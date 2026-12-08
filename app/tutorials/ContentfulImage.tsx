/* eslint-disable jsx-a11y/alt-text */
import Image, { type ImageProps } from "next/image";

type ContentfulLoaderProps = {
  src: string;
  width: number;
  quality?: number;
};

const contentfulLoader = ({ src, width, quality }: ContentfulLoaderProps) => {
  return `${src}?w=${width}&q=${quality || 75}`;
};

const ContentfulImage = (props: ImageProps) => {
  return (
    <Image
      className="object-cover rounded-[16px]"
      loader={contentfulLoader}
      {...props}
    />
  );
};

export { ContentfulImage };