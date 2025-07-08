import { gridItems } from "@/data";
import { BentoGrid, BentoItem } from "./ui/BenetoGrid";

export default function Grid() {
  return (
    <section id="about" className="bg-richBlack">
      <BentoGrid className="w-full py-20">
        {gridItems.map((item, i) => (
          <BentoItem
            id={item.id}
            key={i}
            title={item.title}
            description={item.description}
            className={item.className}
            img={item.img}
            spareImg={item.spareImg}
          />
        ))}
      </BentoGrid>
    </section>
  );
}
