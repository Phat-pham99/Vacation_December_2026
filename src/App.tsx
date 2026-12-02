import {
  startTransition,
  useDeferredValue,
  useEffect,
  useRef,
  useState,
} from "react";
import type { ChangeEvent, ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { format, getDay, getDaysInMonth } from "date-fns";
import { enUS, vi } from "date-fns/locale";
import confetti from "canvas-confetti";
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpFromLine,
  BedDouble,
  Bus,
  CalendarDays,
  Cat,
  Check,
  CheckCheck,
  ChevronRight,
  CircleHelp,
  Clock3,
  Coffee,
  ExternalLink,
  Heart,
  ListChecks,
  MapPin,
  Moon,
  Mountain,
  Plane,
  RotateCcw,
  Route,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Table2,
  Wallet,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  budget,
  budgetCsv,
  calculateBudget,
  categories,
  categoryNames,
  checklist,
  countdown,
  days,
  dayTitles,
  getActivities,
  homestayUrl,
  initialState,
  money,
  parseState,
  services,
  storageKey,
  tr,
  tripProgress,
  tripStart,
} from "./plan";
import type {
  Activity,
  BudgetId,
  Category,
  Copy,
  Lang,
  PlannerState,
  TripDay,
} from "./plan";
import landscape from "./dalat-lake.jpg";
import { catPhotos } from "./assets/cats/photos";

const icons: Record<Category, LucideIcon> = {
  travel: Plane,
  food: Coffee,
  explore: Mountain,
  rest: BedDouble,
};
const tabInfo = [
  { id: "itinerary", icon: Route, label: ["Lịch trình", "Itinerary"] as Copy },
  {
    id: "calendar",
    icon: CalendarDays,
    label: ["Calendar", "Calendar"] as Copy,
  },
  { id: "budget", icon: Wallet, label: ["Chi phí", "Budget"] as Copy },
  {
    id: "checklist",
    icon: ListChecks,
    label: ["Checklist", "Checklist"] as Copy,
  },
] as const;
type Tab = (typeof tabInfo)[number]["id"];
const weekday = (day: number, lang: Lang) =>
  format(new Date(2026, 11, day), "EEEE", {
    locale: lang === "vi" ? vi : enUS,
  });
const timeLabel = (activity: Activity) =>
  `${activity.start}–${activity.end}${activity.endDay === 21 ? " · 21/12" : ""}`;
const mapUrl = (place: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
const toggleId = (list: string[], id: string) =>
  list.includes(id) ? list.filter((value) => value !== id) : [...list, id];

function download(content: string, name: string, mime: string) {
  const url = URL.createObjectURL(new Blob([content], { type: mime }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function CatMeme({
  text,
  orange = false,
  small = false,
  photo = 2,
  lang = "vi",
}: {
  text?: string;
  orange?: boolean;
  small?: boolean;
  photo?: number;
  lang?: Lang;
}) {
  const image = catPhotos[photo];
  return (
    <div
      className={`cat-meme ${orange ? "orange" : "white"} ${small ? "small" : ""} ${image?.url ? "with-photo" : ""}`}
    >
      {image?.url ? (
        <img className="cat-meme-photo" src={image.url} alt={tr(image.alt, lang)} width={180} height={200} loading="lazy" />
      ) : (
        <div className="cat-drawing" aria-hidden="true">
          <Cat strokeWidth={1.4} />
          <span className="cat-paw" />
          <span className="cat-paw right" />
          <Heart className="cat-heart" />
        </div>
      )}
      {text && <p>{text}</p>}
    </div>
  );
}

function IconButton({
  label,
  children,
  onClick,
}: {
  label: string;
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      className="icon-button"
      aria-label={label}
      title={label}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  return (
    <dialog
      ref={dialog}
      className="modal"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === dialog.current) onClose();
      }}
      aria-labelledby="modal-title"
    >
      <header>
        <h2 id="modal-title">{title}</h2>
        <IconButton label="Close / Đóng" onClick={onClose}>
          <X size={20} />
        </IconButton>
      </header>
      {children}
    </dialog>
  );
}

function loadState() {
  try {
    const raw = localStorage.getItem(storageKey);
    return { state: raw ? parseState(raw) : initialState, error: false };
  } catch {
    return { state: initialState, error: true };
  }
}

export default function App() {
  const [boot] = useState(loadState);
  const [state, setState] = useState<PlannerState>(boot.state);
  const [tab, setTab] = useState<Tab>("itinerary");
  const [selectedDay, setSelectedDay] = useState<TripDay>(17);
  const [selectedDate, setSelectedDate] = useState(17);
  const [view, setView] = useState<"timeline" | "table">("timeline");
  const [calendarView, setCalendarView] = useState<"month" | "hours">("month");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [category, setCategory] = useState<Category | "all">("all");
  const [detail, setDetail] = useState<string | null>(null);
  const [photoDetail, setPhotoDetail] = useState<number | null>(null);
  const [imported, setImported] = useState<PlannerState | null>(null);
  const [reset, setReset] = useState(false);
  const [notice, setNotice] = useState<Copy | null>(
    boot.error
      ? [
          "Không đọc được bản lưu. Đang dùng kế hoạch mặc định.",
          "Saved data could not be read. Using the default plan.",
        ]
      : null,
  );
  const [storageFailed, setStorageFailed] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const importInput = useRef<HTMLInputElement>(null);
  const reducedMotion = useReducedMotion();
  const lang = state.lang;
  const say = (viText: string, enText: string) =>
    lang === "vi" ? viText : enText;
  const activities = getActivities(state.returnMode);
  const selectedActivity = activities.find(
    (activity) => activity.id === detail,
  );
  const totals = calculateBudget(state);
  const remaining = countdown(now);
  const progress = tripProgress(now, state.returnMode);
  const dayActivities = activities.filter(
    (activity) => activity.day === selectedDay,
  );
  const visibleActivities = dayActivities.filter(
    (activity) =>
      (category === "all" || activity.category === category) &&
      `${tr(activity.title, lang)} ${activity.place} ${tr(activity.description, lang)}`
        .toLocaleLowerCase()
        .includes(deferredQuery.toLocaleLowerCase()),
  );
  const doneCount = activities.filter((activity) =>
    state.done.includes(activity.id),
  ).length;
  const allPrepared = state.checked.length === checklist.length;

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
      setStorageFailed(false);
    } catch {
      setStorageFailed(true);
    }
    document.documentElement.dataset.theme = state.theme;
    document.documentElement.lang = state.lang;
    document.title = `Đà Lạt 17–20.12.2026 · ${state.lang === "vi" ? "Tui & Xuyên" : "Me & Xuyên"}`;
  }, [state]);
  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(interval);
  }, []);
  useEffect(() => {
    if (!notice) return;
    const timeout = setTimeout(() => setNotice(null), 5000);
    return () => clearTimeout(timeout);
  }, [notice]);

  function update<K extends keyof PlannerState>(
    key: K,
    value: PlannerState[K],
  ) {
    setState((previous) => ({ ...previous, [key]: value }));
  }
  function markActivity(id: string) {
    setState((previous) => ({
      ...previous,
      done: toggleId(previous.done, id),
    }));
  }
  function markCheck(id: string) {
    const next = toggleId(state.checked, id);
    update("checked", next);
    if (next.length === checklist.length) {
      if (!reducedMotion)
        void confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.72 },
          colors: ["#245548", "#e895ab", "#edb45e"],
          disableForReducedMotion: true,
        });
      setNotice([
        "Mèo đã đóng vali. Hai đứa sẵn sàng!",
        "The cat is packed. You two are ready!",
      ]);
    }
  }
  function actualChange(id: BudgetId, raw: string) {
    const actual = { ...state.actual };
    if (raw === "") delete actual[id];
    else {
      const value = Number(raw);
      if (!Number.isFinite(value) || value < 0 || value > 1000000000) return;
      actual[id] = Math.round(value);
    }
    update("actual", actual);
  }
  async function importFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    try {
      if (file.size > 1000000) throw new Error("size");
      setImported(parseState(await file.text()));
    } catch {
      setNotice([
        "File JSON không hợp lệ hoặc vượt 1 MB. Bản hiện tại không đổi.",
        "Invalid JSON or file exceeds 1 MB. Your current plan is unchanged.",
      ]);
    }
  }
  function chooseTab(next: Tab) {
    startTransition(() => setTab(next));
  }

  function renderActivity(activity: Activity) {
    const Icon = icons[activity.category];
    const done = state.done.includes(activity.id);
    return (
      <motion.article
        key={activity.id}
        className={`activity-row ${activity.category} ${done ? "is-done" : ""}`}
        initial={reducedMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="activity-time">
          <strong>{activity.start}</strong>
          <span>
            {activity.end}
            {activity.endDay === 21 && " (+1)"}
          </span>
        </div>
        <div className="activity-marker">
          <Icon size={18} />
        </div>
        <button
          className="activity-main"
          onClick={() => setDetail(activity.id)}
        >
          <div className="activity-title">
            <h3>{tr(activity.title, lang)}</h3>
            {activity.optional && (
              <span className="badge optional">
                {say("Tùy chọn", "Optional")}
              </span>
            )}
          </div>
          <p>
            <MapPin size={13} />
            {activity.place}
          </p>
          <span className="activity-note">
            {tr(activity.description, lang)}
          </span>
        </button>
        <button
          className={`check-button ${done ? "checked" : ""}`}
          aria-label={`${say("Hoàn thành", "Completed")}: ${tr(activity.title, lang)}`}
          aria-pressed={done}
          title={say("Đánh dấu hoàn thành", "Mark as complete")}
          onClick={() => markActivity(activity.id)}
        >
          <Check size={16} />
        </button>
      </motion.article>
    );
  }

  function renderReturnOptions() {
    return (
      <div className="return-options">
        <span>
          <Bus size={16} />
          {say("Xe về 20/12", "Return · 20 Dec")}
        </span>
        <div className="segmented">
          <button
            aria-pressed={state.returnMode === "afternoon"}
            onClick={() => update("returnMode", "afternoon")}
          >
            {say("Chiều", "Afternoon")} 15:30
          </button>
          <button
            aria-pressed={state.returnMode === "night"}
            onClick={() => update("returnMode", "night")}
          >
            {say("Đêm", "Night")} 22:30
          </button>
        </div>
        {state.returnMode === "night" && (
          <small>
            {say("Đến dự kiến 06:00 · 21/12", "Est. arrival 06:00 · 21 Dec")}
          </small>
        )}
      </div>
    );
  }

  function renderServicesTable() {
    return (
      <section className="service-section">
        <div className="section-heading">
          <h2>{say("Ba món cần chốt trước", "Three things to book")}</h2>
          <span className="badge">{state.booked.length}/3</span>
        </div>
        <div className="table-scroll">
          <table>
            <caption className="sr-only">
              {say("Trạng thái dịch vụ", "Booking status")}
            </caption>
            <thead>
              <tr>
                <th>{say("Dịch vụ", "Service")}</th>
                <th>{say("Chi tiết dự kiến", "Tentative details")}</th>
                <th>{say("Trạng thái", "Status")}</th>
                <th>{say("Nguồn", "Source")}</th>
              </tr>
            </thead>
            <tbody>
              {services.map((service) => (
                <tr key={service.id}>
                  <th scope="row">{service.name}</th>
                  <td>{tr(service.detail, lang)}</td>
                  <td>
                    <label className="booking-check">
                      <input
                        type="checkbox"
                        checked={state.booked.includes(service.id)}
                        onChange={() =>
                          update("booked", toggleId(state.booked, service.id))
                        }
                      />
                      {state.booked.includes(service.id)
                        ? say("Đã đặt", "Booked")
                        : say("Chưa đặt", "Not booked")}
                    </label>
                  </td>
                  <td>
                    <a
                      className="icon-link"
                      href={service.url}
                      target="_blank"
                      rel="noreferrer"
                      title={say(
                        "Mở trang chính thức",
                        "Open official website",
                      )}
                      aria-label={`${service.name} · ${say("Trang chính thức", "Official website")}`}
                    >
                      <ExternalLink size={17} />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="fineprint">
          <CircleHelp size={14} />
          {say(
            "Giá, giờ, view phòng và lịch Festival Hoa chưa xác nhận. Trạng thái đặt do bạn tự đánh dấu.",
            "Prices, times, room views and Flower Festival dates are unconfirmed. Booking status is marked by you.",
          )}
        </p>
      </section>
    );
  }

  function renderCalendar() {
    const offset = (getDay(new Date(2026, 11, 1)) + 6) % 7;
    const cells = Array.from(
      {
        length:
          Math.ceil((offset + getDaysInMonth(new Date(2026, 11, 1))) / 7) * 7,
      },
      (_, index) => index - offset + 1,
    );
    const dayEvents = activities.filter(
      (activity) => activity.day === selectedDate,
    );
    const dueTasks = checklist.filter((item) => item.due === selectedDate);
    const weekdays =
      lang === "vi"
        ? ["T2", "T3", "T4", "T5", "T6", "T7", "CN"]
        : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    return (
      <section>
        <div className="section-heading">
          <div>
            <span className="eyebrow">DECEMBER / 2026</span>
            <h2>{say("Những ngày dành cho nhau", "Days for each other")}</h2>
          </div>
          <div className="segmented">
            <button
              aria-pressed={calendarView === "month"}
              onClick={() => setCalendarView("month")}
            >
              <CalendarDays size={16} />
              {say("Tháng", "Month")}
            </button>
            <button
              aria-pressed={calendarView === "hours"}
              onClick={() => setCalendarView("hours")}
            >
              <Clock3 size={16} />
              {say("4 ngày", "4 days")}
            </button>
          </div>
        </div>
        {calendarView === "month" ? (
          <div className="calendar-layout">
            <div>
              <div className="month-grid weekday-head">
                {weekdays.map((value) => (
                  <span key={value}>{value}</span>
                ))}
              </div>
              <div className="month-grid">
                {cells.map((date) =>
                  date < 1 || date > 31 ? (
                    <div key={date} className="calendar-blank" />
                  ) : (
                    <button
                      key={date}
                      className={`calendar-cell ${days.includes(date as TripDay) ? "trip-date" : ""} ${selectedDate === date ? "selected" : ""}`}
                      aria-pressed={selectedDate === date}
                      aria-label={`${weekday(date, lang)} ${date}/12/2026`}
                      onClick={() => setSelectedDate(date)}
                    >
                      <strong>{date}</strong>
                      {days.includes(date as TripDay) ? (
                        <>
                          <span className="cell-label">Đà Lạt</span>
                          <div className="event-dots">
                            {activities
                              .filter((activity) => activity.day === date)
                              .slice(0, 5)
                              .map((activity) => (
                                <i
                                  key={activity.id}
                                  className={activity.category}
                                />
                              ))}
                          </div>
                        </>
                      ) : checklist.some((item) => item.due === date) ? (
                        <span className="cell-label task-label">
                          <ListChecks size={12} />
                          {say("Chuẩn bị", "Prepare")}
                        </span>
                      ) : date === 21 && state.returnMode === "night" ? (
                        <span className="cell-label">
                          <Bus size={12} />
                          06:00
                        </span>
                      ) : null}
                    </button>
                  ),
                )}
              </div>
              <div className="calendar-legend">
                <span>
                  <i className="legend-dot green" />
                  {say("Ngày đi", "Trip days")}
                </span>
                <span>
                  <i className="legend-dot pink" />
                  {say("Chuẩn bị", "Preparation")}
                </span>
                <span>UTC+7</span>
              </div>
            </div>
            <aside className="calendar-agenda">
              <span className="eyebrow">{weekday(selectedDate, lang)}</span>
              <h3>{selectedDate}.12.2026</h3>
              {dayEvents.map((activity) => (
                <button
                  className="agenda-item"
                  key={activity.id}
                  onClick={() => setDetail(activity.id)}
                >
                  <span className={`agenda-dot ${activity.category}`} />
                  <div>
                    <small>{timeLabel(activity)}</small>
                    <strong>{tr(activity.title, lang)}</strong>
                  </div>
                  <ChevronRight size={16} />
                </button>
              ))}
              {dueTasks.map((task) => (
                <label className="agenda-task" key={task.id}>
                  <input
                    type="checkbox"
                    checked={state.checked.includes(task.id)}
                    onChange={() => markCheck(task.id)}
                  />
                  <span>{tr(task.title, lang)}</span>
                </label>
              ))}
              {selectedDate === 21 && state.returnMode === "night" && (
                <p className="arrival-note">
                  <Bus size={18} />
                  {say(
                    "06:00 · Đến TP.HCM dự kiến. Bến đến cần xác nhận.",
                    "06:00 · Estimated HCMC arrival. Confirm arrival station.",
                  )}
                </p>
              )}
              {!dayEvents.length &&
                !dueTasks.length &&
                !(selectedDate === 21 && state.returnMode === "night") && (
                  <CatMeme
                    orange
                    photo={5}
                    lang={lang}
                    text={say(
                      "Ngày này mèo chưa có hẹn.",
                      "The cat has no plans today.",
                    )}
                  />
                )}
            </aside>
          </div>
        ) : (
          <>
            <div className="schedule-scroll">
              <div className="schedule">
                <div className="schedule-heading">
                  <span>UTC+7</span>
                  {days.map((day) => (
                    <button
                      key={day}
                      onClick={() => {
                        setSelectedDay(day);
                        chooseTab("itinerary");
                      }}
                    >
                      <strong>{day}/12</strong>
                      <small>{weekday(day, lang)}</small>
                    </button>
                  ))}
                </div>
                <div className="schedule-body">
                  <div className="hour-labels">
                    {Array.from({ length: 20 }, (_, index) => (
                      <span key={index}>
                        {String(index + 5).padStart(2, "0")}:00
                      </span>
                    ))}
                  </div>
                  {days.map((day) => (
                    <div className="schedule-day" key={day}>
                      {activities
                        .filter((activity) => activity.day === day)
                        .map((activity) => {
                          const startMinutes =
                            Number(activity.start.slice(0, 2)) * 60 +
                            Number(activity.start.slice(3));
                          const endMinutes =
                            activity.endDay === 21
                              ? 1440
                              : Number(activity.end.slice(0, 2)) * 60 +
                                Number(activity.end.slice(3));
                          return (
                            <button
                              key={activity.id}
                              className={`schedule-event ${activity.category} ${endMinutes - startMinutes < 60 ? "compact" : ""} ${activity.optional ? "optional-event" : ""}`}
                              style={{
                                top: ((startMinutes - 300) / 60) * 76,
                                height: Math.max(
                                  34,
                                  ((endMinutes - startMinutes) / 60) * 76 - 5,
                                ),
                              }}
                              onClick={() => setDetail(activity.id)}
                              title={`${timeLabel(activity)} · ${tr(activity.title, lang)}`}
                            >
                              <small>{timeLabel(activity)}</small>
                              <strong>{tr(activity.title, lang)}</strong>
                              {activity.optional && (
                                <span>{say("Tùy chọn", "Optional")}</span>
                              )}
                            </button>
                          );
                        })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {state.returnMode === "night" && (
              <p className="arrival-note">
                <Bus size={16} />
                {say(
                  "Xe đêm tiếp tục qua ngày 21/12 · đến TP.HCM dự kiến 06:00.",
                  "Night bus continues into 21 Dec · estimated HCMC arrival at 06:00.",
                )}
              </p>
            )}
          </>
        )}
        {renderReturnOptions()}
      </section>
    );
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a href="#" className="brand" aria-label="Đà Lạt">
          <Cat size={27} />
          <span>
            đi chơi<span className="brand-dot">.</span>
          </span>
        </a>
        <span className="topbar-note">
          <Heart size={14} />
          {say("Tui & Xuyên", "Me & Xuyên")}
        </span>
        <div className="topbar-tools">
          <div
            className="language-toggle"
            aria-label={say("Ngôn ngữ", "Language")}
          >
            <button
              aria-pressed={lang === "vi"}
              onClick={() => update("lang", "vi")}
            >
              VI
            </button>
            <span>/</span>
            <button
              aria-pressed={lang === "en"}
              onClick={() => update("lang", "en")}
            >
              EN
            </button>
          </div>
          <IconButton
            label={say("Đổi chế độ sáng / tối", "Toggle light / dark theme")}
            onClick={() =>
              update("theme", state.theme === "light" ? "dark" : "light")
            }
          >
            {state.theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
          </IconButton>
          <span className="tool-divider" />
          <IconButton
            label={say("Xuất JSON", "Export JSON")}
            onClick={() =>
              download(
                JSON.stringify(state, null, 2),
                "dalat-2026.json",
                "application/json",
              )
            }
          >
            <ArrowDownToLine size={19} />
          </IconButton>
          <IconButton
            label={say("Nhập JSON", "Import JSON")}
            onClick={() => importInput.current?.click()}
          >
            <ArrowUpFromLine size={19} />
          </IconButton>
          <IconButton
            label={say("Đặt lại kế hoạch", "Reset plan")}
            onClick={() => setReset(true)}
          >
            <RotateCcw size={18} />
          </IconButton>
        </div>
        <input
          ref={importInput}
          type="file"
          accept=".json,application/json"
          className="sr-only"
          onChange={importFile}
        />
      </header>
      <section className="trip-banner" aria-label="Đà Lạt 17–20.12.2026">
        <img
          src={landscape}
          alt={say(
            "Toàn cảnh Hồ Xuân Hương vào buổi sáng ở Đà Lạt",
            "Morning panorama of Xuân Hương Lake in Đà Lạt",
          )}
        />
        <div className="banner-shade" />
        <div className="banner-content">
          <span className="banner-kicker">
            <MapPin size={14} />
            ĐÀ LẠT, VIỆT NAM
          </span>
          <h1>
            Đà Lạt <span>17–20.12.2026</span>
          </h1>
          <p>
            {say(
              "Bốn ngày. Hai đứa. Một chiếc vali đầy niềm vui.",
              "Four days. Two of us. A suitcase full of little joys.",
            )}
          </p>
          <div className="banner-tags">
            <span>
              <CalendarDays size={14} />
              {say("4 ngày · 3 đêm", "4 days · 3 nights")}
            </span>
            <a href={homestayUrl} target="_blank" rel="noreferrer">
              <BedDouble size={14} />
              Miền Sương Khói
              <ExternalLink size={12} />
            </a>
          </div>
        </div>
        <div className="banner-cats">
          <span className="speech-bubble">
            {say(
              "Đi với người yêu. Mang theo hệ điều hành mèo.",
              "Travelling with my love. Powered by cat energy.",
            )}
          </span>
          <div className="cat-duo">
            <CatMeme photo={4} lang={lang} />
            <CatMeme orange photo={1} lang={lang} />
          </div>
        </div>
        <span className="photo-location">
          {say(
            "Hồ Xuân Hương · Trần Huy Phương",
            "Xuân Hương Lake · Trần Huy Phương",
          )}
        </span>
      </section>
      <section className="summary-band">
        <div className="summary-item">
          <span>
            <Clock3 size={15} />
            {new Date(tripStart) > now
              ? say("Đếm ngược", "Countdown")
              : progress < 1
                ? say("Đang đi chơi", "On our trip")
                : say("Đã về nhà", "Back home")}
          </span>
          <strong>
            {new Date(tripStart) > now ? (
              <>
                {remaining.days}
                <small>
                  {say(" ngày ", " days ")}
                  {remaining.hours}
                  {say(" giờ ", " hr ")}
                  {remaining.minutes}
                  {say(" phút", " min")}
                </small>
              </>
            ) : (
              <>
                {Math.round(progress * 100)}
                <small>% {say("hành trình", "journey")}</small>
              </>
            )}
          </strong>
        </div>
        <div className="summary-item">
          <span>
            <Wallet size={15} />
            {say("Mục tiêu cho hai đứa", "Budget for two")}
          </span>
          <strong>
            12.000.000<small>đ</small>
          </strong>
        </div>
        <div className="summary-item">
          <span>
            <ListChecks size={15} />
            {say("Vali đã sẵn sàng", "Ready to go")}
          </span>
          <strong>
            {state.checked.length}
            <small>
              /{checklist.length} {say("việc", "tasks")}
            </small>
          </strong>
        </div>
        <div className="summary-item progress-item">
          <span>
            <Route size={15} />
            {say("Hành trình thực tế", "Trip progress")}
          </span>
          <div className="journey-progress">
            <div style={{ width: `${progress * 100}%` }} />
            <span
              style={{ left: `${Math.min(94, Math.max(3, progress * 100))}%` }}
            >
              {progress < 0.2 ? <Plane size={20} /> : <Bus size={20} />}
            </span>
          </div>
          <small>
            SGN <ArrowRight size={12} /> DLI <ArrowRight size={12} /> TP.HCM
          </small>
        </div>
      </section>
      <nav
        className="tabs"
        role="tablist"
        aria-label={say("Kế hoạch du lịch", "Travel plan")}
      >
        {tabInfo.map((item, index) => (
          <button
            id={`tab-${item.id}`}
            role="tab"
            aria-controls={`panel-${item.id}`}
            aria-selected={tab === item.id}
            tabIndex={tab === item.id ? 0 : -1}
            key={item.id}
            onClick={() => chooseTab(item.id)}
            onKeyDown={(event) => {
              if (
                !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)
              )
                return;
              event.preventDefault();
              const next =
                event.key === "Home"
                  ? 0
                  : event.key === "End"
                    ? tabInfo.length - 1
                    : (index +
                        (event.key === "ArrowRight" ? 1 : -1) +
                        tabInfo.length) %
                      tabInfo.length;
              chooseTab(tabInfo[next].id);
              document.getElementById(`tab-${tabInfo[next].id}`)?.focus();
            }}
          >
            <item.icon size={18} />
            <span>{tr(item.label, lang)}</span>
            {item.id === "checklist" && (
              <small>
                {state.checked.length}/{checklist.length}
              </small>
            )}
          </button>
        ))}
        <span className="saved-status">
          <ShieldCheck size={13} />
          {storageFailed
            ? say("Chưa lưu được", "Not saved")
            : say("Lưu trên máy này", "Saved on this device")}
        </span>
      </nav>
      <main>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            id={`panel-${tab}`}
            role="tabpanel"
            aria-labelledby={`tab-${tab}`}
            initial={reducedMotion ? false : { opacity: 0, rotateX: -3, y: 8 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
          >
            {tab === "itinerary" && (
              <>
                <div className="itinerary-layout">
                  <aside className="route-sidebar">
                    <span className="eyebrow">
                      {say("MỘT CHUYẾN ĐI NHỎ", "A LITTLE GETAWAY")}
                    </span>
                    <h2>{say("Theo dấu hai đứa", "Our little trail")}</h2>
                    <div className="route-days">
                      {days.map((day, index) => (
                        <button
                          key={day}
                          className={`route-day ${selectedDay === day ? "active" : ""}`}
                          aria-pressed={selectedDay === day}
                          onClick={() => setSelectedDay(day)}
                        >
                          <span className="route-number">0{index + 1}</span>
                          <span>
                            <small>
                              {weekday(day, lang)} · {day}/12
                            </small>
                            <strong>{tr(dayTitles[day], lang)}</strong>
                          </span>
                          <ChevronRight size={16} />
                        </button>
                      ))}
                    </div>
                    <div className="sidebar-bottom">
                      <span className="badge optional">
                        <Sparkles size={12} />
                        {say("Không chạy deadline", "No rushing allowed")}
                      </span>
                      <CatMeme
                        orange
                        photo={0}
                        lang={lang}
                        text={say(
                          "Lịch có thể dày. Nhưng giấc ngủ phải đủ.",
                          "The plan can be full. The nap must be fuller.",
                        )}
                      />
                      <div className="tiny-progress">
                        <span>{say("Đã tận hưởng", "Enjoyed")}</span>
                        <strong>
                          {doneCount}/{activities.length}
                        </strong>
                      </div>
                      <progress value={doneCount} max={activities.length} />
                    </div>
                  </aside>
                  <section className="day-section">
                    <div className="section-heading">
                      <div>
                        <span className="eyebrow">
                          DAY 0{selectedDay - 16} / {selectedDay}.12.2026
                        </span>
                        <h2>{tr(dayTitles[selectedDay], lang)}</h2>
                      </div>
                      <div className="segmented icon-segment">
                        <button
                          aria-pressed={view === "timeline"}
                          title="Timeline"
                          aria-label="Timeline"
                          onClick={() => setView("timeline")}
                        >
                          <Route size={18} />
                        </button>
                        <button
                          aria-pressed={view === "table"}
                          title={say("Bảng lịch trình", "Itinerary table")}
                          aria-label={say("Bảng lịch trình", "Itinerary table")}
                          onClick={() => setView("table")}
                        >
                          <Table2 size={18} />
                        </button>
                      </div>
                    </div>
                    <div className="filterbar">
                      <label className="search-field">
                        <Search size={16} />
                        <input
                          aria-label={say("Tìm hoạt động", "Search activities")}
                          placeholder={say(
                            "Tìm một cuộc hẹn…",
                            "Find a little adventure…",
                          )}
                          value={query}
                          onChange={(event) => setQuery(event.target.value)}
                        />
                        {query && (
                          <button
                            aria-label={say("Xóa tìm kiếm", "Clear search")}
                            onClick={() => setQuery("")}
                          >
                            <X size={14} />
                          </button>
                        )}
                      </label>
                      <select
                        aria-label={say("Loại hoạt động", "Activity category")}
                        value={category}
                        onChange={(event) =>
                          setCategory(event.target.value as Category | "all")
                        }
                      >
                        <option value="all">
                          {say("Tất cả hoạt động", "All activities")}
                        </option>
                        {categories.map((value) => (
                          <option key={value} value={value}>
                            {tr(categoryNames[value], lang)}
                          </option>
                        ))}
                      </select>
                    </div>
                    {selectedDay === 20 && renderReturnOptions()}
                    {view === "timeline" ? (
                      <div className="activity-list">
                        {visibleActivities.map(renderActivity)}
                      </div>
                    ) : (
                      <div className="table-scroll">
                        <table className="itinerary-table">
                          <caption className="sr-only">
                            {say("Bảng lịch trình", "Itinerary table")}{" "}
                            {selectedDay}/12
                          </caption>
                          <thead>
                            <tr>
                              <th>{say("Giờ", "Time")}</th>
                              <th>
                                {say(
                                  "Hoạt động / địa điểm",
                                  "Activity / location",
                                )}
                              </th>
                              <th>{say("Chi phí 2 người", "Cost for two")}</th>
                              <th>{say("Xong", "Done")}</th>
                            </tr>
                          </thead>
                          <tbody>
                            {visibleActivities.map((activity) => (
                              <tr key={activity.id}>
                                <td className="nowrap">
                                  {timeLabel(activity)}
                                </td>
                                <td>
                                  <button
                                    className="table-detail"
                                    onClick={() => setDetail(activity.id)}
                                  >
                                    {tr(activity.title, lang)}
                                    {activity.optional && (
                                      <span className="badge optional">
                                        {say("Tùy chọn", "Optional")}
                                      </span>
                                    )}
                                  </button>
                                  <a
                                    href={mapUrl(activity.place)}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="place-link"
                                  >
                                    <MapPin size={12} />
                                    {activity.place}
                                  </a>
                                </td>
                                <td>
                                  {activity.range
                                    ? `${money(activity.range[0], lang)} – ${money(activity.range[1], lang)}`
                                    : say(
                                        "Trong ngân sách chung",
                                        "In the overall budget",
                                      )}
                                </td>
                                <td>
                                  <input
                                    aria-label={`${say("Hoàn thành", "Completed")}: ${tr(activity.title, lang)}`}
                                    type="checkbox"
                                    checked={state.done.includes(activity.id)}
                                    onChange={() => markActivity(activity.id)}
                                  />
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                    {!visibleActivities.length && (
                      <div className="empty-state">
                        <CatMeme
                          photo={5}
                          lang={lang}
                          text={say(
                            "Mèo tìm mãi chưa thấy cuộc hẹn này.",
                            "The cat could not find that adventure.",
                          )}
                        />
                      </div>
                    )}
                    <div className="day-footnote">
                      <Heart size={14} />
                      {say(
                        "Nếu mệt thì nghỉ. Đi cùng nhau mới là phần quan trọng.",
                        "Rest when tired. Being together is the important part.",
                      )}
                    </div>
                  </section>
                </div>
                {renderServicesTable()}
              </>
            )}
            {tab === "calendar" && renderCalendar()}
            {tab === "budget" && (
              <section>
                <div className="section-heading">
                  <div>
                    <span className="eyebrow">
                      {say("CHO HAI NGƯỜI", "FOR TWO PEOPLE")}
                    </span>
                    <h2>
                      {say(
                        "Chiếc ví cũng đi du lịch",
                        "The wallet is coming, too",
                      )}
                    </h2>
                  </div>
                  <button
                    className="button secondary"
                    onClick={() =>
                      download(
                        budgetCsv(state),
                        "dalat-budget.csv",
                        "text/csv;charset=utf-8",
                      )
                    }
                  >
                    <ArrowDownToLine size={16} />
                    CSV
                  </button>
                </div>
                <div className="budget-overview">
                  <div>
                    <span>
                      {say("Dự toán giữa + dự phòng", "Midpoint + reserve")}
                    </span>
                    <strong>{money(totals.total, lang)}</strong>
                    <small>
                      {say("Mỗi người", "Per person")} ·{" "}
                      {money(totals.total / 2, lang)}
                    </small>
                  </div>
                  <div>
                    <span>{say("Thực chi đã ghi", "Recorded spending")}</span>
                    <strong>{money(totals.actual, lang)}</strong>
                    <small>
                      {totals.recorded}/6{" "}
                      {say("hạng mục đã nhập", "categories recorded")}
                    </small>
                  </div>
                  <div>
                    <span>
                      {say(
                        "Dự báo tổng + dự phòng",
                        "Forecast total + reserve",
                      )}
                    </span>
                    <strong>{money(totals.forecast, lang)}</strong>
                    <small>
                      {say(
                        "Thực chi đã nhập + dự toán khoản còn lại",
                        "Recorded actuals + remaining estimates",
                      )}
                    </small>
                  </div>
                </div>
                <div className="budget-controls">
                  <label htmlFor="reserve">
                    {say("Dự phòng", "Reserve")}{" "}
                    <strong>{state.reserve}%</strong>
                  </label>
                  <input
                    id="reserve"
                    type="range"
                    min="0"
                    max="30"
                    step="1"
                    value={state.reserve}
                    onChange={(event) =>
                      update("reserve", Number(event.target.value))
                    }
                  />
                  <span>
                    {say("Khoảng gốc", "Original range")}:{" "}
                    {money(totals.min, lang)} – {money(totals.max, lang)}
                  </span>
                </div>
                <div
                  className={`budget-warning ${totals.forecast > 12000000 ? "over" : "under"}`}
                >
                  <Wallet size={19} />
                  <div>
                    <strong>
                      {totals.forecast > 12000000
                        ? say(
                            `Dự báo vượt mục tiêu ${money(totals.forecast - 12000000, lang)}`,
                            `Forecast is ${money(totals.forecast - 12000000, lang)} over budget`,
                          )
                        : say(
                            `Còn ${money(12000000 - totals.forecast, lang)} trong mục tiêu`,
                            `${money(12000000 - totals.forecast, lang)} below budget`,
                          )}
                    </strong>
                    <span>
                      {say(
                        "Mèo xin giữ tiền lẩu. Mình xem lại giá phòng trước nhé.",
                        "The cat votes to keep the hotpot fund. Check room rates first.",
                      )}
                    </span>
                  </div>
                  <Cat size={32} />
                </div>
                <div className="table-scroll">
                  <table className="budget-table">
                    <caption className="sr-only">
                      {say(
                        "Dự toán và thực chi (VND)",
                        "Estimates and actual spending (VND)",
                      )}
                    </caption>
                    <thead>
                      <tr>
                        <th>{say("Hạng mục", "Category")}</th>
                        <th>{say("Khoảng dự toán", "Estimate range")}</th>
                        <th>{say("Mức giữa", "Midpoint")}</th>
                        <th>{say("Thực chi · VND", "Actual · VND")}</th>
                        <th>{say("Chênh lệch", "Variance")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {budget.map((item) => (
                        <tr key={item.id}>
                          <th scope="row">
                            {tr(item.name, lang)}
                            <small>{tr(item.detail, lang)}</small>
                          </th>
                          <td>
                            {money(item.min, lang)}
                            <small>– {money(item.max, lang)}</small>
                          </td>
                          <td>{money((item.min + item.max) / 2, lang)}</td>
                          <td>
                            <input
                              type="number"
                              inputMode="numeric"
                              min="0"
                              max="1000000000"
                              step="1"
                              placeholder="—"
                              aria-label={`${say("Thực chi", "Actual spending")}: ${tr(item.name, lang)}`}
                              value={state.actual[item.id] ?? ""}
                              onChange={(event) =>
                                actualChange(item.id, event.target.value)
                              }
                            />
                          </td>
                          <td
                            className={
                              state.actual[item.id] !== undefined &&
                              state.actual[item.id]! > (item.min + item.max) / 2
                                ? "over-text"
                                : ""
                            }
                          >
                            {state.actual[item.id] === undefined
                              ? "—"
                              : money(
                                  state.actual[item.id]! -
                                    (item.min + item.max) / 2,
                                  lang,
                                )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr>
                        <th>{say("Tổng đã ghi", "Recorded total")}</th>
                        <td colSpan={2}>
                          {totals.recorded}/6 {say("hạng mục", "categories")}
                        </td>
                        <td>{money(totals.actual, lang)}</td>
                        <td>{money(totals.variance, lang)}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
                <p className="fineprint">
                  {say(
                    "Ô trống = chưa ghi, số 0 = không chi. Chênh lệch chỉ tính các khoản đã nhập; dự toán không phải báo giá. Mọi khoản dành cho hai người.",
                    "Blank = unrecorded, 0 = no spending. Variance compares recorded items only; estimates are not quotes. All amounts are for two.",
                  )}
                </p>
                <CatMeme
                  orange
                  small
                  photo={3}
                  lang={lang}
                  text={say(
                    "Đã tính tiền cà phê. Chưa tính độ mê người yêu.",
                    "Coffee is in the budget. Being in love is priceless.",
                  )}
                />
              </section>
            )}
            {tab === "checklist" && (
              <section>
                <div className="section-heading">
                  <div>
                    <span className="eyebrow">
                      {say("TRƯỚC NGÀY 17.12", "BEFORE 17 DEC")}
                    </span>
                    <h2>
                      {say(
                        "Đóng vali, mở niềm vui",
                        "Pack a bag, unpack some joy",
                      )}
                    </h2>
                  </div>
                  <span className="completion-count">
                    <CheckCheck size={18} />
                    {state.checked.length}/{checklist.length}
                  </span>
                </div>
                <div className="checklist-progress">
                  <progress
                    value={state.checked.length}
                    max={checklist.length}
                  />
                  <span>
                    {Math.round(
                      (state.checked.length / checklist.length) * 100,
                    )}
                    %
                  </span>
                </div>
                <div className="checklist-layout">
                  <div>
                    {(["booking", "packing", "before"] as const).map(
                      (group) => (
                        <section className="check-group" key={group}>
                          <h3>
                            {group === "booking"
                              ? say(
                                  "01 · Chốt dịch vụ",
                                  "01 · Book the essentials",
                                )
                              : group === "packing"
                                ? say(
                                    "02 · Trong chiếc vali",
                                    "02 · In the suitcase",
                                  )
                                : say(
                                    "03 · Trước khi lên đường",
                                    "03 · Before departure",
                                  )}
                          </h3>
                          {checklist
                            .filter((item) => item.group === group)
                            .map((item) => (
                              <label
                                className={`check-item ${state.checked.includes(item.id) ? "done" : ""}`}
                                key={item.id}
                              >
                                <input
                                  type="checkbox"
                                  checked={state.checked.includes(item.id)}
                                  onChange={() => markCheck(item.id)}
                                />
                                <span>{tr(item.title, lang)}</span>
                                <small>{item.due}/12</small>
                              </label>
                            ))}
                        </section>
                      ),
                    )}
                  </div>
                  <aside className="checklist-cat">
                    <CatMeme
                      orange
                      photo={allPrepared ? 1 : 2}
                      lang={lang}
                      text={
                        allPrepared
                          ? say(
                              "Vali: xong. Người yêu: có. Mèo: đi ké.",
                              "Bag: packed. Love: here. Cat: coming along.",
                            )
                          : say(
                              "Tui đã chuẩn bị tinh thần. Còn vali thì… để tí.",
                              "Emotionally ready. Physically packed… not yet.",
                            )
                      }
                    />
                    <div className="packing-note">
                      <Mountain size={20} />
                      <strong>
                        {say(
                          "Mang áo ấm & phương án mưa",
                          "Bring warm layers & a rain plan",
                        )}
                      </strong>
                      <p>
                        {say(
                          "Thời tiết tháng 12 chỉ là tham khảo. Xem dự báo gần ngày đi; không chạy đèo khi đường xấu.",
                          "December weather is only a guide. Check forecasts near departure; skip passes in unsafe conditions.",
                        )}
                      </p>
                    </div>
                  </aside>
                </div>
                {renderServicesTable()}
              </section>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
      {catPhotos.some((photo) => photo.url) && (
        <section className="cat-gallery" aria-labelledby="cat-gallery-title">
          <div className="section-heading">
            <h2 id="cat-gallery-title"><Cat size={20} />{say("Biệt đội đi ké", "The little travel crew")}</h2>
            <Heart size={18} />
          </div>
          <div className="cat-gallery-grid">
            {catPhotos.map((photo, index) => photo.url && (
              <motion.figure key={photo.file} initial={reducedMotion ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: reducedMotion ? 0 : index * 0.05 }}>
                <button className="cat-photo-trigger" onClick={() => setPhotoDetail(index)} aria-label={say(`Xem ảnh: ${tr(photo.alt, lang)}`, `View photo: ${tr(photo.alt, lang)}`)}>
                  <img src={photo.url} alt={tr(photo.alt, lang)} loading="lazy" width={240} height={240} />
                </button>
                <figcaption>{tr(photo.caption, lang)}</figcaption>
              </motion.figure>
            ))}
          </div>
        </section>
      )}
      <footer>
        <span>
          <Cat size={16} />
          {say(
            "Tui & Xuyên · Đà Lạt, tháng Mười Hai.",
            "Me & Xuyên · Đà Lạt, this December.",
          )}
        </span>
        <details>
          <summary>
            {say("Nguồn ảnh & dữ liệu", "Photo & data credits")}
          </summary>
          <p>
            {say(
              "Kế hoạch dự kiến, không phải xác nhận đặt dịch vụ.",
              "Tentative plan, not a booking confirmation.",
            )}
          </p>
          <p>
            <a
              href="https://commons.wikimedia.org/wiki/File:Ho_Xuan_Huong_-_Huy_Phuong_2.jpg"
              target="_blank"
              rel="noreferrer"
            >
              Hồ Xuân Hương · Trần Huy Phương
            </a>{" "}
            ·{" "}
            <a
              href="https://creativecommons.org/licenses/by-sa/3.0/"
              target="_blank"
              rel="noreferrer"
            >
              CC BY-SA 3.0
            </a>{" "}
            · {say("cắt khung hiển thị", "display crop")}
          </p>
        </details>
      </footer>
      {photoDetail !== null && catPhotos[photoDetail]?.url && (
        <Modal title={tr(catPhotos[photoDetail].caption, lang)} onClose={() => setPhotoDetail(null)}>
          <img className="cat-photo-full" src={catPhotos[photoDetail].url} alt={tr(catPhotos[photoDetail].alt, lang)} />
        </Modal>
      )}
      {storageFailed && (
        <div className="storage-warning" role="alert">
          {say(
            "Trình duyệt không cho lưu dữ liệu. Xuất JSON trước khi đóng trang.",
            "Browser storage is unavailable. Export JSON before closing.",
          )}
        </div>
      )}
      <AnimatePresence>
        {notice && (
          <motion.div
            className="toast"
            role="status"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <Cat size={19} />
            <span>{tr(notice, lang)}</span>
            <IconButton
              label={say("Đóng thông báo", "Dismiss notice")}
              onClick={() => setNotice(null)}
            >
              <X size={16} />
            </IconButton>
          </motion.div>
        )}
      </AnimatePresence>
      {selectedActivity && (
        <Modal
          title={tr(selectedActivity.title, lang)}
          onClose={() => setDetail(null)}
        >
          <div className="modal-meta">
            <span className={`badge ${selectedActivity.category}`}>
              {tr(categoryNames[selectedActivity.category], lang)}
            </span>
            {selectedActivity.optional && (
              <span className="badge optional">
                {say("Tùy chọn", "Optional")}
              </span>
            )}
            <span>
              {selectedActivity.day}/12 · {timeLabel(selectedActivity)}
            </span>
          </div>
          <p className="modal-description">
            {tr(selectedActivity.description, lang)}
          </p>
          <p className="modal-place">
            <MapPin size={17} />
            {selectedActivity.place}
          </p>
          {selectedActivity.range && (
            <p>
              {say("Tham khảo cho hai người", "Estimate for two")}:{" "}
              {money(selectedActivity.range[0], lang)} –{" "}
              {money(selectedActivity.range[1], lang)}
            </p>
          )}
          <div className="modal-actions">
            <a
              className="button secondary"
              href={mapUrl(selectedActivity.place)}
              target="_blank"
              rel="noreferrer"
            >
              <MapPin size={16} />
              Google Maps
              <ExternalLink size={14} />
            </a>
            <button
              className="button"
              aria-pressed={state.done.includes(selectedActivity.id)}
              onClick={() => markActivity(selectedActivity.id)}
            >
              <Check size={16} />
              {state.done.includes(selectedActivity.id)
                ? say("Đã tận hưởng", "Enjoyed")
                : say("Đánh dấu xong", "Mark complete")}
            </button>
          </div>
          <p className="fineprint">
            {say(
              "Địa điểm và thời gian dự kiến · cần xác nhận.",
              "Tentative place and time · please confirm.",
            )}
          </p>
        </Modal>
      )}
      {imported && (
        <Modal
          title={say(
            "Thay bằng bản kế hoạch này?",
            "Replace with this snapshot?",
          )}
          onClose={() => setImported(null)}
        >
          <p>
            {say(
              "Bản nhập sẽ thay trạng thái hoàn thành, thực chi và lựa chọn đang lưu trên máy này.",
              "Import replaces completion status, spending and preferences saved on this device.",
            )}
          </p>
          <p>
            {imported.checked.length}/{checklist.length}{" "}
            {say("việc đã xong", "tasks completed")} ·{" "}
            {money(calculateBudget(imported).actual, lang)}{" "}
            {say("thực chi", "spent")}
          </p>
          <div className="modal-actions">
            <button
              className="button secondary"
              onClick={() => setImported(null)}
            >
              <X size={16} />
              {say("Hủy", "Cancel")}
            </button>
            <button
              className="button"
              onClick={() => {
                setState(imported);
                setImported(null);
                setNotice(["Đã nhập kế hoạch.", "Snapshot imported."]);
              }}
            >
              <ArrowUpFromLine size={16} />
              {say("Thay thế", "Replace")}
            </button>
          </div>
        </Modal>
      )}
      {reset && (
        <Modal
          title={say(
            "Đưa mèo về vạch xuất phát?",
            "Send the cat back to the start?",
          )}
          onClose={() => setReset(false)}
        >
          <p>
            {say(
              "Xóa trạng thái hoàn thành và thực chi trên máy này. Bạn có thể xuất JSON trước để giữ bản cũ.",
              "Clear completion status and spending on this device. Export JSON first to keep a copy.",
            )}
          </p>
          <div className="modal-actions">
            <button
              className="button secondary"
              onClick={() => setReset(false)}
            >
              <X size={16} />
              {say("Hủy", "Cancel")}
            </button>
            <button
              className="button"
              onClick={() => {
                setState({ ...initialState, lang, theme: state.theme });
                setReset(false);
                setDetail(null);
                setNotice(["Đã đặt lại kế hoạch.", "Plan reset."]);
              }}
            >
              <RotateCcw size={16} />
              {say("Đặt lại", "Reset")}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
