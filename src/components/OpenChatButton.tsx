"use client";

export default function OpenChatButton({
  prompt,
  className = "btn btn-lime shine",
  children,
}: {
  prompt?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      data-magnetic
      onClick={() => {
        window.dispatchEvent(
          new CustomEvent("fcp:open-chat", { detail: { prompt } })
        );
      }}
      className={className}
    >
      {children}
    </button>
  );
}
