import { useState, type ComponentPropsWithoutRef } from 'react';

interface PreviewImageProps extends Omit<ComponentPropsWithoutRef<'img'>, 'srcSet'> {
  src: string;
  previewSrc?: string;
}

export default function PreviewImage({ src, previewSrc, onError, ...props }: PreviewImageProps) {
  const [failedPreview, setFailedPreview] = useState<string>();
  const showPreview = previewSrc && previewSrc !== src && previewSrc !== failedPreview;

  return (
    <img
      {...props}
      src={showPreview ? previewSrc : src}
      loading="lazy"
      decoding="async"
      onError={(event) => {
        if (showPreview) {
          setFailedPreview(previewSrc);
        } else {
          onError?.(event);
        }
      }}
    />
  );
}
