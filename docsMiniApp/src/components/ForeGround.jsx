import { useRef } from "react";
import Card from "./Card";

const ForeGround = () => {
  const ref = useRef(null);
  const data = [
    {
      disc: "This is the background color  of the card that will  be displayed.",
      filesize: ".9mb",
      close: false,
      tag: { isOpen: true, tagTitle: "Download Now", tagColor: "green" },
    },
    {
      disc: "This is the background color  of the card that will  be displayed.",
      filesize: ".9mb",
      close: false,
      tag: { isOpen: true, tagTitle: "Download Now", tagColor: "green" },
    },
    {
      disc: "This is the background color  of the card that will  be displayed.",
      filesize: ".9mb",
      close: false,
      tag: { isOpen: true, tagTitle: "Download Now", tagColor: "green" },
    }
  ];
  return (
    <div ref ={ref} className=" w-full h-full fixed top-0 left-0 z-3 flex gap-5 flexwrap-wrap p-10">
      {data.map((item, index) => (
        <Card data = {item} reference ={ref} />
      ))}
    </div>
  );
};
export default ForeGround;
