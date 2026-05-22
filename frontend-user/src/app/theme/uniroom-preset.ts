import { definePreset } from '@primevue/themes'
import Aura from '@primevue/themes/aura'

/**
 * UniRoom — refined slate + terracotta accent. Dark mode tuned for contrast.
 */
export const UniRoomPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#fdf4f2',
      100: '#fce8e4',
      200: '#f9d0c8',
      300: '#f2a99a',
      400: '#e87d66',
      500: '#d65a42',
      600: '#c0442e',
      700: '#a13726',
      800: '#853022',
      900: '#6f2b20',
      950: '#3c130e',
    },
    colorScheme: {
      light: {
        surface: {
          0: '#ffffff',
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        },
        primary: {
          color: '{primary.600}',
          contrastColor: '#ffffff',
          hoverColor: '{primary.700}',
          activeColor: '{primary.800}',
        },
      },
      dark: {
        surface: {
          0: '#1a222d',
          50: '#151c26',
          100: '#232d3b',
          200: '#2f3d4f',
          300: '#3d4f66',
          400: '#5c7089',
          500: '#8fa3bc',
          600: '#b8c5d6',
          700: '#d5dee9',
          800: '#e8eef4',
          900: '#f4f7fa',
          950: '#ffffff',
        },
        primary: {
          color: '{primary.400}',
          contrastColor: '{surface.950}',
          hoverColor: '{primary.300}',
          activeColor: '{primary.200}',
        },
        // Aura maps inputs to surface.950 / text to surface.0 — inverted in our scale
        formField: {
          background: '{surface.100}',
          disabledBackground: '{surface.200}',
          filledBackground: '{surface.100}',
          filledHoverBackground: '{surface.200}',
          filledFocusBackground: '{surface.200}',
          borderColor: '{surface.300}',
          hoverBorderColor: '{surface.400}',
          focusBorderColor: '{primary.color}',
          color: '{surface.900}',
          disabledColor: '{surface.500}',
          placeholderColor: '{surface.500}',
          iconColor: '{surface.500}',
        },
        text: {
          color: '{surface.900}',
          hoverColor: '{surface.950}',
          mutedColor: '{surface.500}',
          hoverMutedColor: '{surface.600}',
        },
        content: {
          background: '{surface.100}',
          hoverBackground: '{surface.200}',
          borderColor: '{surface.300}',
          color: '{surface.900}',
          hoverColor: '{surface.950}',
        },
      },
    },
  },
  components: {
    toast: {
      colorScheme: {
        dark: {
          error: {
            detailColor: '{surface.800}',
          },
          success: {
            detailColor: '{surface.800}',
          },
          info: {
            detailColor: '{surface.800}',
          },
          warn: {
            detailColor: '{surface.800}',
          },
          secondary: {
            detailColor: '{surface.800}',
          },
        },
      },
    },
    message: {
      colorScheme: {
        dark: {
          error: {
            color: '{red.400}',
          },
          success: {
            color: '{green.400}',
          },
          info: {
            color: '{blue.400}',
          },
          warn: {
            color: '{yellow.400}',
          },
        },
      },
    },
    select: {
      colorScheme: {
        dark: {
          overlay: {
            background: '{content.background}',
            borderColor: '{content.border.color}',
            color: '{text.color}',
          },
          option: {
            focusBackground: '{content.hover.background}',
            focusColor: '{text.hover.color}',
            selectedBackground: 'color-mix(in srgb, {primary.color} 24%, {content.background})',
            selectedFocusBackground:
              'color-mix(in srgb, {primary.color} 32%, {content.hover.background})',
            selectedColor: '{text.hover.color}',
            selectedFocusColor: '{text.hover.color}',
          },
        },
      },
    },
    togglebutton: {
      colorScheme: {
        dark: {
          root: {
            background: '{content.background}',
            borderColor: '{content.border.color}',
            color: '{text.muted.color}',
            hoverBackground: '{content.hover.background}',
            hoverColor: '{text.color}',
            checkedBackground: '{content.background}',
            checkedColor: '{primary.color}',
            checkedBorderColor: '{content.border.color}',
          },
          content: {
            padding: '0.4rem 0.55rem',
            borderRadius: '0.375rem',
            checkedBackground: 'color-mix(in srgb, {primary.color} 24%, {content.background})',
            checkedShadow: 'none',
          },
          icon: {
            color: '{text.muted.color}',
            hoverColor: '{text.color}',
            checkedColor: '{primary.color}',
          },
        },
        light: {
          root: {
            background: '{surface.0}',
            borderColor: '{surface.200}',
            color: '{text.muted.color}',
            hoverBackground: '{surface.100}',
            hoverColor: '{text.color}',
            checkedBackground: '{surface.0}',
            checkedColor: '{primary.color}',
            checkedBorderColor: '{surface.200}',
          },
          content: {
            checkedBackground: 'color-mix(in srgb, {primary.color} 12%, {surface.0})',
            checkedShadow: 'none',
          },
        },
      },
    },
    selectbutton: {
      colorScheme: {
        dark: {
          root: {
            borderRadius: '{border.radius.md}',
          },
        },
      },
    },
  },
})

export const PRIMEVUE_THEME_OPTIONS = {
  prefix: 'p',
  darkModeSelector: '.uniroom-dark',
  cssLayer: false,
} as const
