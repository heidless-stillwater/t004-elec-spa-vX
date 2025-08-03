"use client"

<<<<<<< HEAD
import * as React from "react"
import { Moon, Palette, Sun } from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
=======
import * as React from 'react';
import { Moon, Palette, Sun } from 'lucide-react';
import { useTheme } from '@/components/theme-provider';
import { Button } from '@/components/ui/button';
>>>>>>> v0-0
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
<<<<<<< HEAD
} from "@/components/ui/dropdown-menu"
import { Switch } from "@/components/ui/switch"
=======
} from '@/components/ui/dropdown-menu';
import { Switch } from '@/components/ui/switch';
import { appThemes, type ThemeCategory } from '@/lib/themes';
>>>>>>> v0-0


const categoryLabels: Record<ThemeCategory, string> = {
  bespokeThemes: 'Bespoke',
  primaryColorsThemes: 'Primary Colors',
  daisyUIThemes: 'DaisyUI Themes',
  greyscaleThemes: 'Greyscale',
  customThemes: 'Custom',
}

export function ThemeToggle() {
<<<<<<< HEAD
  const { mode, setMode, setColorTheme } = useTheme();
=======
  const { mode, setMode, colorTheme, setColorTheme, category: activeCategory } = useTheme();

  const handleSetColorTheme = (category: ThemeCategory, themeName: string) => {
    setColorTheme(category, themeName);
  };
  
  const isDark = mode === 'dark';
>>>>>>> v0-0

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Palette className="h-[1.2rem] w-[1.2rem]" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <div className="flex items-center justify-between p-2">
          <div className='flex items-center gap-2'>
            {mode === 'dark' ? <Moon size={16} /> : <Sun size={16} />}
            <span>{mode === 'dark' ? 'Dark' : 'Light'} Mode</span>
          </div>
          <Switch
<<<<<<< HEAD
            checked={mode === 'dark'}
            onCheckedChange={(checked) => setMode(checked ? 'dark' : 'light')}
          />
        </div>
=======
            checked={isDark}
            onCheckedChange={(checked) => setMode(checked ? 'dark' : 'light')}
          />
        </div>
        {(Object.keys(appThemes) as ThemeCategory[]).map((cat) => (
          appThemes[cat].length > 0 &&
          <DropdownMenuSub key={cat}>
            <DropdownMenuSubTrigger>
              <span>{categoryLabels[cat]}</span>
            </DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent>
                {appThemes[cat].map((t) => (
                  <DropdownMenuItem key={t.name} onClick={() => handleSetColorTheme(cat, t.name)} className="capitalize flex items-center gap-2">
                    {t.symbol && <span style={{ color: `hsl(${t.swatchColor})` }}>{t.symbol}</span>}
                    <span>{t.name}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
        ))}
>>>>>>> v0-0
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
