// The GenClass logo (the wireframe G), drawn inline so it takes the text colour.
export const GenClassMark = ({ className = '' }: { className?: string }) => (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
        <path
            fill="currentColor"
            fillRule="evenodd"
            d="M4.60 70.39L30.31 97L95.40 97L67.83 41.85L59.09 46.22L77.18 82.41L34.53 56.46L34.53 23.58L72.09 12.36L69.29 3L20.45 17.59ZM34.53 87.23L34.53 63.32L73.82 87.23ZM15.60 67.71L28.29 25.45L28.67 25.33L28.67 81.24Z"
        />
    </svg>
);
