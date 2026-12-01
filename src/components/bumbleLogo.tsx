function BumbleLogo() {
    return (
        <div className="inline-flex items-center gap-2.5 select-none">
            <span
                className="w-8 h-8 rounded-xl bg-bumble-yellow flex items-center justify-center shadow-xs shrink-0"
                aria-hidden="true"
            >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-bumble-ink">
                <path d="M12 2.25 4.2 6.75v9L12 20.25l7.8-4.5v-9L12 2.25Zm3.8 11.45H8.2v-1.5h7.6v1.5Zm0-3.1H8.2V9.1h7.6v1.5Z" />
            </svg>
            </span>
            <h1 className="font-display font-bold text-xl tracking-tight text-bumble-ink whitespace-nowrap">
                be<span className="text-bumble-muted">m</span>bu<span className="text-bumble-muted">le</span>
            </h1>
        </div>
    )
}

export default BumbleLogo