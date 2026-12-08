/* eslint-disable jsx-a11y/alt-text */
import Image from 'next/image';

const contentfulLoader = ({ src, width, quality }) => {
  return `${src}?w=${width}&q=${quality || 75}`;
};

const ContentfulImage = (props) => {
  return <Image className='object-cover rounded-[16px]' loader={contentfulLoader} {...props} />;
};

export { ContentfulImage };
