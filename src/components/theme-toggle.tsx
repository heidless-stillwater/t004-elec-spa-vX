'use client';

import * as React from 'react';
import { Moon, Palette, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Switch } from '@/components/ui/switch';

const themes = {
  Custom: [
    { name: 'light', color: 'hsl(210 20% 98%)', symbol: '☀️' },
    { name: 'forest', color: 'hsl(120 60% 30%)', symbol: '🌲' },
    { name: 'cyberpunk', color: 'hsl(280 100% 60%)', symbol: '🤖' },
    { name: 'cupcake', color: 'hsl(345 90% 60%)', symbol: '🧁' },
    { name: 'bumblebee', color: 'hsl(50 100% 60%)', symbol: '🐝' },
    { name: 'emerald', color: 'hsl(150 70% 40%)', symbol: '💎' },
    { name: 'corporate', color: 'hsl(220 30% 45%)', symbol: '🏢' },
    { name: 'synthwave', color: 'hsl(275 100% 65%)', symbol: '🌃' },
    { name: 'retro', color: 'hsl(40 90% 60%)', symbol: '🕹️' },
    { name: 'valentine', color: 'hsl(340 90% 60%)', symbol: '❤️' },
    { name: 'halloween', color: 'hsl(30 100% 55%)', symbol: '🎃' },
    { name: 'garden', color: 'hsl(120 60% 40%)', symbol: '🌿' },
    { name: 'aqua', color: 'hsl(190 100% 50%)', symbol: '💧' },
    { name: 'lofi', color: 'hsl(210 20% 40%)', symbol: '🎵' },
    { name: 'pastel', color: 'hsl(320 70% 80%)', symbol: '🎨' },
    { name: 'fantasy', color: 'hsl(270 80% 60%)', symbol: '🦄' },
    { name: 'wireframe', color: 'hsl(0 0% 50%)', symbol: '📏' },
    { name: 'black', color: 'hsl(0 0% 0%)', symbol: '🖤' },
    { name: 'luxury', color: 'hsl(45 90% 60%)', symbol: '🏆' },
    { name: 'dracula', color: 'hsl(280 80% 70%)', symbol: '🧛' },
    { name: 'cmyk', color: 'hsl(180 100% 50%)', symbol: '🖨️' },
    { name: 'autumn', color: 'hsl(30 100% 50%)', symbol: '🍂' },
    { name: 'business', color: 'hsl(210 50% 35%)', symbol: '💼' },
    { name: 'acid', color: 'hsl(90 100% 50%)', symbol: '🧪' },
    { name: 'lemonade', color: 'hsl(60 90% 60%)', symbol: '🍋' },
    { name: 'night', color: 'hsl(180 80% 60%)', symbol: '🌙' },
    { name: 'coffee', color: 'hsl(30 40% 40%)', symbol: '☕' },
    { name: 'winter', color: 'hsl(200 80% 50%)', symbol: '❄️' },
  ],
  'Primary Colors': [
      { name: "red", symbol: "🔴", color: "hsl(0 84% 60%)" },
      { name: "orange", symbol: "🟠", color: "hsl(25 95% 53%)" },
      { name: "amber", symbol: "🟡", color: "hsl(45 93% 47%)" },
      { name: "yellow", symbol: "💛", color: "hsl(53 98% 50%)" },
      { name: "lime", symbol: "🟢", color: "hsl(84 81% 48%)" },
      { name: "green", symbol: "💚", color: "hsl(142 76% 36%)" },
      { name: "emerald", symbol: "❇️", color: "hsl(160 84% 39%)" },
      { name: "teal", symbol: "💠", color: "hsl(175 84% 39%)" },
      { name: "cyan", symbol: "🌀", color: "hsl(188 95% 42%)" },
      { name: "sky", symbol: "☁️", color: "hsl(200 98% 52%)" },
      { name: "blue", symbol: "🔵", color: "hsl(221 83% 53%)" },
      { name: "indigo", symbol: "🔷", color: "hsl(240 82% 59%)" },
      { name: "violet", symbol: "🟣", color: "hsl(262 83% 58%)" },
      { name: "purple", symbol: "💜", color: "hsl(283 81% 53%)" },
      { name: "fuchsia", symbol: "💖", color: "hsl(306 95% 53%)" },
      { name: "pink", symbol: "🌸", color: "hsl(326 90% 59%)" },
      { name: "rose", symbol: "🌹", color: "hsl(340 91% 56%)" }
  ],
  'Greyscale': [
      { name: "slate", symbol: "⚫", color: "hsl(215 28% 45%)" },
      { name: "gray", symbol: "🔘", color: "hsl(220 9% 46%)" },
      { name: "zinc", symbol: "🔗", color: "hsl(240 6% 46%)" },
      { name: "neutral", symbol: "⚪", color: "hsl(0 0% 45%)" },
      { name: "stone", symbol: "🗿", color: "hsl(25 6% 46%)" }
  ]
};

export function ThemeToggle() {
  const { theme: mode, setTheme } = useTheme();
  const [colorTheme, setColorTheme] = React.useState('halloween');

  React.useEffect(() => {
    const savedTheme = localStorage.getItem('color-theme') || 'halloween';
    setColorTheme(savedTheme);
  }, []);

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', colorTheme);
    localStorage.setItem('color-theme', colorTheme);
  }, [colorTheme]);

  const handleSetColorTheme = (themeName: string) => {
    setColorTheme(themeName);
  };
  
  const isDark = mode === 'dark';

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
            {isDark ? <Moon size={16} /> : <Sun size={16} />}
            <span>{isDark ? 'Dark' : 'Light'} Mode</span>
          </div>
          <Switch
            checked={isDark}
            onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
          />
        </div>
        {Object.entries(themes).map(([category, themeList]) => (
            <DropdownMenuSub key={category}>
                <DropdownMenuSubTrigger>
                    <span>{category}</span>
                </DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                    <DropdownMenuSubContent>
                    {themeList.map((t) => (
                        <DropdownMenuItem key={t.name} onClick={() => handleSetColorTheme(t.name)} className="capitalize flex items-center gap-2">
                        <span style={{ color: t.color }}>{t.symbol}</span>
                        <span>{t.name === 'light' ? 'Default' : t.name}</span>
                        </DropdownMenuItem>
                    ))}
                    </DropdownMenuSubContent>
                </DropdownMenuPortal>
            </DropdownMenuSub>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
