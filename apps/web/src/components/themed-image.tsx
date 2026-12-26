interface ThemedImageProps extends Omit<React.ComponentProps<"img">, "src" | "loading"> {
  light: string;
  dark: string;
}

/** The server does not know the theme, so CSS picks the picture. A hidden lazy picture is never downloaded. */
export function ThemedImage({ light, dark, alt, className = "", ...props }: ThemedImageProps) {
  return (
    <>
      <img
        {...props}
        src={light}
        alt={alt}
        loading="lazy"
        data-theme="light"
        className={`dark:hidden ${className}`}
      />
      <img
        {...props}
        src={dark}
        alt={alt}
        loading="lazy"
        data-theme="dark"
        className={`not-dark:hidden ${className}`}
      />
    </>
  );
}
