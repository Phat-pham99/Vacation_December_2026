import type { Copy } from "../../plan";
import sleepyCat from "./efbdaee3-efbe-4374-830a-3b502071d834.jpg";
import curiousCat from "./213f05d0-e1c2-4850-bad2-91de6739e6a5.jpg";
import restingCat from "./7aae4ec2-a7ae-4f4b-aa43-2eb0995c9e26.jpg";
import pateCat from "./b0d41fc6-727a-4ca8-a5c7-4f02de9adec7.jpg";
import cuddlingCats from "./f7c1f36b-a832-4175-ad24-e5e291b3ba48.jpg";
import surprisedCat from "./2c858622-d469-47e0-8868-b0810d9f37fa.jpg";
import peekingCat from "./0afdc314-d760-4b7b-803b-6ced244e5066.jpg";

export const catPhotos: { file: string; url: string; alt: Copy; caption: Copy }[] = [
  {
    file: "efbdaee3-efbe-4374-830a-3b502071d834.jpg",
    url: sleepyCat,
    alt: ["Mèo tam thể ngồi nhìn xuống", "A calico cat looking down"],
    caption: ["Nghe nói mai phải dậy săn mây.", "Apparently we have to wake up for clouds."],
  },
  {
    file: "213f05d0-e1c2-4850-bad2-91de6739e6a5.jpg",
    url: curiousCat,
    alt: ["Mèo tam thể đặt chân lên ghế", "A calico cat reaching onto a chair"],
    caption: ["Cho tui đi ké với.", "Save a seat for me."],
  },
  {
    file: "7aae4ec2-a7ae-4f4b-aa43-2eb0995c9e26.jpg",
    url: restingCat,
    alt: ["Mèo tam thể nằm thư giãn trên sàn", "A calico cat relaxing on the floor"],
    caption: ["Lịch trình tiếp theo: nằm.", "Next stop: a nap."],
  },
  {
    file: "b0d41fc6-727a-4ca8-a5c7-4f02de9adec7.jpg",
    url: pateCat,
    alt: ["Mèo đeo nơ hồng ôm hộp pâté", "A cat wearing a pink bow and holding pâté"],
    caption: ["Khoản này không được cắt ngân sách.", "This budget item is non-negotiable."],
  },
  {
    file: "f7c1f36b-a832-4175-ad24-e5e291b3ba48.jpg",
    url: cuddlingCats,
    alt: ["Hai chú mèo ôm nhau trên chăn", "Two cats cuddling on a blanket"],
    caption: ["Đi đâu cũng được. Miễn là cùng nhau.", "Anywhere is lovely, as long as we are together."],
  },
  {
    file: "2c858622-d469-47e0-8868-b0810d9f37fa.jpg",
    url: surprisedCat,
    alt: ["Mèo tam thể nhìn lên với mắt tròn", "A wide-eyed calico cat looking up"],
    caption: ["Ủa, tới giờ lên xe rồi hả?", "Wait, is it already time for the bus?"],
  },
  {
    file: "0afdc314-d760-4b7b-803b-6ced244e5066.jpg",
    url: peekingCat,
    alt: ["Mèo ló đầu nhìn ra từ sau cánh cửa", "A cat peeking out from behind a door"],
    caption: ["Nghe nói hai người đi chơi không rủ tui?", "Did someone plan a trip without inviting me?"],
  },
];