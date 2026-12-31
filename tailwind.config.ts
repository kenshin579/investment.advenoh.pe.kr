import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        // 홈 그래프 위에 제목과 숫자 판을 겹쳐 놓을 수 있는 폭. 이보다 좁으면 위아래로 쌓는다
        wide: "1081px",
        // 글 화면에서 왼쪽에 제목(290px), 오른쪽에 본문(560px 이상)을 나란히 놓을 수 있는 폭
        split: "961px",
      },
      fontFamily: {
        sans: ["var(--font-plex-kr)", "Apple SD Gothic Neo", "Malgun Gothic", "sans-serif"],
        // 큰 숫자. 숫자와 라틴 글자만 들어 있어 한글은 뒤의 글꼴로 넘어간다
        number: ["var(--font-plex-condensed)", "var(--font-plex-kr)", "Apple SD Gothic Neo", "Malgun Gothic", "sans-serif"],
      },
      // 한글 글꼴은 굵기마다 파일이 따로라 400·600·700 세 굵기만 받는다 (src/app/layout.tsx)
      fontWeight: {
        medium: "600",
      },
      maxWidth: {
        page: "1440px",
      },
      padding: {
        gutter: "clamp(16px, 3.55vw, 48px)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        faint: "var(--faint)",
        up: "var(--up)",
        down: "var(--down)",
        panel: {
          DEFAULT: "var(--panel)",
          foreground: "var(--panel-foreground)",
          muted: "var(--panel-muted)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        chart: {
          "1": "var(--chart-1)",
          "2": "var(--chart-2)",
          "3": "var(--chart-3)",
          "4": "var(--chart-4)",
          "5": "var(--chart-5)",
        },
        sidebar: {
          DEFAULT: "var(--sidebar-background)",
          foreground: "var(--sidebar-foreground)",
          primary: "var(--sidebar-primary)",
          "primary-foreground": "var(--sidebar-primary-foreground)",
          accent: "var(--sidebar-accent)",
          "accent-foreground": "var(--sidebar-accent-foreground)",
          border: "var(--sidebar-border)",
          ring: "var(--sidebar-ring)",
        },
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
