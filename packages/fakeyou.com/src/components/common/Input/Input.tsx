import React, {MouseEvent} from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: IconDefinition;
  label?: string;
  textArea?: boolean;
  className?: string;
  onClickPopout?: ((e: MouseEvent) => void) | undefined;
}

export default function Input({
  label,
  icon,
  textArea,
  className,
  onClickPopout,
  ...rest
}: InputProps) {
  return (
    <div className={className}>
      {label && <label className="sub-title">{label}</label>}

      <div  className={`
        position-relative
        form-group
        ${icon ? "input-icon" : ""}
      `}>
        {icon && (
          <FontAwesomeIcon icon={icon} className="form-control-feedback" />
        )}
        <input className="form-control" {...rest} />
        {onClickPopout && 
          <div
            className="position-absolute w-100 h-100 top-0 left-0"
            onClick={onClickPopout}
          />
        }
      </div>
    </div>
  );
}
