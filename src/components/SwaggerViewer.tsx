"use client";

import dynamic from "next/dynamic";
import React, { useMemo, useRef, useState } from "react";

const SwaggerUI = dynamic(() => import("swagger-ui-react"), {
  ssr: false,
});

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

function createClearableFileInputPlugin() {
  return {
    wrapComponents: {
      Input: (OriginalInput: React.ComponentType<InputProps>) => {
        const ClearableInput: React.FC<InputProps> = (props) => {
          const wrapperRef = useRef<HTMLDivElement>(null);
          const [fileName, setFileName] = useState("");

          if (props.type !== "file") {
            return <OriginalInput {...props} />;
          }

          const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            const file = e.target?.files?.[0] ?? null;
            setFileName(file ? file.name : "");
            props.onChange?.(e);
          };

          const handleClear = () => {
            const input = wrapperRef.current?.querySelector(
              'input[type="file"]'
            ) as HTMLInputElement | null;
            if (input) {
              input.value = "";
            }
            setFileName("");
            props.onChange?.({
              target: { files: [] as unknown as FileList, value: "" },
            } as unknown as React.ChangeEvent<HTMLInputElement>);
          };

          return (
            <div
              ref={wrapperRef}
              className="inline-flex flex-wrap items-center gap-2"
            >
              <OriginalInput {...props} onChange={handleChange} />
              {fileName && !props.disabled && (
                <button
                  type="button"
                  onClick={handleClear}
                  title={`Remove ${fileName}`}
                  className="rounded border border-red-300 bg-red-50 px-2 py-1 text-xs font-medium text-red-700 hover:bg-red-100 cursor-pointer"
                >
                  ✕ Remove
                </button>
              )}
            </div>
          );
        };
        ClearableInput.displayName = "ClearableFileInput";
        return ClearableInput;
      },
    },
  };
}

export default function SwaggerViewer() {
  const basePath =
    typeof window !== "undefined"
      ? window.location.pathname.replace(/\/$/, "")
      : "";

  const plugins = useMemo(() => [createClearableFileInputPlugin()], []);

  return <SwaggerUI url={`${basePath}/openapi.yaml`} plugins={plugins} />;
}
