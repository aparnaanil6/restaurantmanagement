export default function PrimaryButton({
    className = '',
    disabled,
    children,
    ...props
}) {
    return (
        <button
            {...props}
            className={
                `inline-flex justify-center items-center rounded-xl border border-transparent bg-primary-fixed px-6 py-3 text-sm font-bold text-on-primary-fixed transition-all duration-200 hover:bg-primary-fixed-dim focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 active:scale-95 shadow-sm ${
                    disabled && 'opacity-25'
                } ` + className
            }
            disabled={disabled}
        >
            {children}
        </button>
    );
}
