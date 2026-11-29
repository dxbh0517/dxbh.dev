/** The dxbh mark: the ui.dxbh.dev tile and "D", without the "UI" tag. */
export function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg className="mark" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path className="mark__tile" d="M7 0H29a3 3 0 0 1 3 3V17L17 32H3a3 3 0 0 1-3-3V7Z" />
      <path
        className="mark__ink"
        fillRule="evenodd"
        d="M6.5 5.5H15.5L21 11V18L15.5 23.5H6.5ZM10 9V20H14L17.5 16.5V12.5L14 9Z"
      />
    </svg>
  );
}
