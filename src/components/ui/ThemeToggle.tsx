import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from '@/lib/theme';
import { cn } from '@/lib/cn';


export const ThemeToggle = () => {
  const { theme, isDark, setTheme } = useTheme();

  function handleChangeTheme(event: React.MouseEvent<HTMLButtonElement>) {
    const selectedTheme = event.currentTarget.getAttribute("aria-label") || "dark"

    if (selectedTheme){
      setTheme(selectedTheme)
      console.log(`${selectedTheme}`)
    }
    
  }

  return (
    <div>
      <button
        type="button"
        aria-label='light'
        onClick={handleChangeTheme}
        className={
          cn(
            "inline-flex size-10 items-center justify-center rounded-full hover:bg-muted",
            theme === "light" && "bg-muted"
          )
        }
      >
        <Sun className="size-5" />
      </button>

      <button
        type="button"
        aria-label='dark'
        onClick={handleChangeTheme}
        className={cn(
            "inline-flex size-10 items-center justify-center rounded-full hover:bg-muted",
            theme === "dark" && "bg-muted"
          )
        }
      >
        <Moon className="size-5" />
      </button>

      <button
        type="button"
        aria-label='system'
        onClick={handleChangeTheme}
        className={cn(
            "inline-flex size-10 items-center justify-center rounded-full hover:bg-muted",
            theme === "system" && "bg-muted"
          )
        }
      >
        <Monitor className='size-5' />
      </button>
    </div>
  );
}
