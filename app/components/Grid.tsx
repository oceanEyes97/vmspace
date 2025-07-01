import { gridItems } from "@/data";
import { BentoGrid, BentoGridItem } from "./ui/BenetoGrid";

export default function Grid() {
  return (
    <section id="about" className="bg-richBlack">
      <BentoGrid>
        {gridItems.map(
          (
            {
              id,
              title,
              description,
              className,
              img,
              imgClassName,
              titleClassName,
              spareImg,
            },
            index
          ) => (
            <BentoGridItem
              id={id}
              key={id}
              title={title}
              description={description}
              className={className}
              img={img}
              imgClassName={imgClassName}
              titleClassName={titleClassName}
              spareImg={spareImg}
            />
          )
        )}
      </BentoGrid>
    </section>
  );
}
