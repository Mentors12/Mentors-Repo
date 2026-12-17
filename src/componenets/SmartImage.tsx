import { useState } from "react";
import { cn } from "@/lib/utils";

type SmartImageProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  wrapperClassName?: string;
};

/** Image with a two-line shimmer placeholder shown until it loads. */
const SmartImage = ({ className, wrapperClassName, onLoad, ...props }: SmartImageProps) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={cn("relative w-full h-full", wrapperClassName)}>
      {!loaded && (
        <div className="img-skeleton absolute inset-0 overflow-hidden bg-muted flex flex-col items-center justify-center gap-2 px-6">
          <div className="h-2.5 w-3/4 rounded-full bg-foreground/10" />
          <div className="h-2.5 w-1/2 rounded-full bg-foreground/10" />
        </div>
      )}
      <img
        {...props}
        loading={props.loading ?? "lazy"}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        onError={() => setLoaded(true)}
        className={cn(className, "transition-opacity duration-500", loaded ? "opacity-100" : "opacity-0")}
      />
    </div>
  );
};

export default SmartImage;