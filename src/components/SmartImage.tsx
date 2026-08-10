import { useState } from "react";
import { cn } from "@/lib/utils";

type Props = React.ImgHTMLAttributes<HTMLImageElement> & { wrapperClassName?: string };

const SmartImage = ({ className, wrapperClassName, onLoad, onError, ...props }: Props) => {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={cn("relative w-full h-full", wrapperClassName)}>
      {!loaded && (
        <div className="absolute inset-0 img-skeleton" aria-hidden="true">
          <span className="glow-line glow-line-1" />
          <span className="glow-line glow-line-2" />
        </div>
      )}
      <img
        {...props}
        className={cn(className, "transition-opacity duration-500", loaded ? "opacity-100" : "opacity-0")}
        onLoad={(e) => { setLoaded(true); onLoad?.(e); }}
        onError={(e) => { setLoaded(true); onError?.(e); }}
      />
    </div>
  );
};

export default SmartImage;
