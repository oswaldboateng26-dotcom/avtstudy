import animate from "tailwindcss-animate";

/**
 * AVT Study palette.
 *
 * `slate` is remapped to a neutral ramp tinted with the brand navy (#0B1F4D),
 * so every component that uses slate reads as on-brand.
 */
const navyNeutral = {
  50: "hsl(220 30% 98%)",
  100: "hsl(220 26% 95%)",
  200: "hsl(220 20% 89%)",
  300: "hsl(220 16% 80%)",
  400: "hsl(221 14% 45%)",
  500: "hsl(221 16% 36%)",
  600: "hsl(222 20% 29%)",
  700: "hsl(222 28% 23%)",
  800: "hsl(222 45% 19%)",
  900: "hsl(221.8 75% 17.3%)",
  950: "hsl(222 75% 10%)",
};

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ["class"],
    content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
  	extend: {
  		opacity: Object.fromEntries(Array.from({ length: 101 }, (_, i) => [i, `${i / 100}`])),
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		colors: {
  			slate: navyNeutral,
  			action: {
  				DEFAULT: 'hsl(var(--action) / <alpha-value>)',
  				foreground: 'hsl(var(--action-foreground))'
  			},
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			ink: 'hsl(var(--ink))',
  			surface: 'hsl(var(--surface))',
  			gold: 'hsl(var(--gold))',
  			goldbar: 'hsl(var(--gold-bar))',
  			vlevel: 'hsl(var(--violet))',
  			mastery: 'hsl(var(--mastery))',
  			deadline: 'hsl(var(--deadline))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			},
  			sidebar: {
  				DEFAULT: 'hsl(var(--sidebar-background))',
  				foreground: 'hsl(var(--sidebar-foreground))',
  				primary: 'hsl(var(--sidebar-primary))',
  				'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
  				accent: 'hsl(var(--sidebar-accent))',
  				'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
  				border: 'hsl(var(--sidebar-border))',
  				ring: 'hsl(var(--sidebar-ring))'
  			}
  		},
  		fontFamily: {
  			heading: ['var(--font-heading)'],
  			body: ['var(--font-body)'],
  			display: ['var(--font-display)'],
  			mono: ['var(--font-mono)']
  		},
  		keyframes: {
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			},
  			'pulse-ring': {
  				'0%': { opacity: '0.7', transform: 'scale(0.9)' },
  				'70%': { opacity: '0', transform: 'scale(1.6)' },
  				'100%': { opacity: '0', transform: 'scale(1.6)' }
  			},
  			'rise': {
  				from: { opacity: '0', transform: 'translateY(10px)' },
  				to: { opacity: '1', transform: 'translateY(0)' }
  			},
  			marquee: {
  				from: { transform: 'translateX(0)' },
  				to: { transform: 'translateX(-50%)' }
  			},
  			float: {
  				'0%, 100%': { transform: 'translateY(0)' },
  				'50%': { transform: 'translateY(-10px)' }
  			},
  			drift: {
  				'0%, 100%': { transform: 'translate(0, 0) scale(1)' },
  				'50%': { transform: 'translate(14px, -12px) scale(1.06)' }
  			},
  			twinkle: {
  				'0%, 100%': { opacity: '0.2', transform: 'scale(0.8) rotate(0deg)' },
  				'50%': { opacity: '1', transform: 'scale(1.3) rotate(45deg)' }
  			},
  			bob: {
  				'0%, 100%': { transform: 'translateY(0)' },
  				'50%': { transform: 'translateY(-7px)' }
  			},
  			wiggle: {
  				'0%, 100%': { transform: 'rotate(-3deg)' },
  				'50%': { transform: 'rotate(3deg)' }
  			},
  			'spin-slow': {
  				from: { transform: 'rotate(0deg)' },
  				to: { transform: 'rotate(360deg)' }
  			},
  			sweep: {
  				from: { backgroundPosition: '-200% 0' },
  				to: { backgroundPosition: '200% 0' }
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out',
  			'pulse-ring': 'pulse-ring 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
  			rise: 'rise 0.5s ease-out both',
  			marquee: 'marquee 38s linear infinite',
  			float: 'float 7s ease-in-out infinite',
  			drift: 'drift 12s ease-in-out infinite',
  			twinkle: 'twinkle 3.4s ease-in-out infinite',
  			bob: 'bob 3.6s ease-in-out infinite',
  			wiggle: 'wiggle 2.6s ease-in-out infinite',
  			'spin-slow': 'spin-slow 20s linear infinite',
  			sweep: 'sweep 2.8s linear infinite'
  		}
  	}
  },
  plugins: [animate],
}
