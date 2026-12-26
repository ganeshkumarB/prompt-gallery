---
title: Map a Figma component to code
category: Figma with AI
tool: Claude
model: Claude Sonnet 5.6
tested: 2026-12-27
result:
result_alt:
when: A component exists in Figma and in code, and the two need to match.
tip: Paste the Figma properties and the code types. It cannot match names it has not seen.
blanks:
  component: Button
  path: src/components/Button.tsx
  figma properties: 6 properties: type, size, state, has icon, icon, label
  code: the ButtonProps type with 8 props
---

## Prompt

Map the Figma component [component] to the React component at [path]. Match each Figma variant property to a prop (variant, size, state) and each boolean property to an optional prop. Write the Code Connect file so Dev Mode shows a real, copy-pasteable usage example for the selected variant. Then tell me which props exist in code but have no Figma property, and which Figma properties have no prop.

Figma properties:
[figma properties]

Code:
[code]

## Result

Save this as `src/components/Button.figma.tsx`:

```tsx
import figma from '@figma/code-connect';
import { Button } from './Button';

figma.connect(
  Button,
  // Replace with your link: right-click the Button component set > Copy link to selection
  'https://www.figma.com/design/FILE_KEY/FILE_NAME?node-id=NODE_ID',
  {
    props: {
      variant: figma.enum('Type', {
        Primary: 'primary',
        Ghost: 'ghost',
        Danger: 'danger',
      }),
      size: figma.enum('Size', {
        Small: 'sm',
        Medium: 'md',
        Large: 'lg',
      }),
      // Default and Hover are left unmapped, so `disabled` is omitted for them
      disabled: figma.enum('State', {
        Disabled: true,
      }),
      icon: figma.boolean('Has icon', {
        true: figma.instance('Icon'),
        false: undefined,
      }),
      label: figma.string('Label'),
    },
    example: ({ variant, size, disabled, icon, label }) => (
      <Button variant={variant} size={size} disabled={disabled} icon={icon}>
        {label}
      </Button>
    ),
  },
);
```

For Type=Danger, Size=Small, State=Disabled, Has icon=false and Label="Delete", Dev Mode should show roughly:

```tsx
<Button variant="danger" size="sm" disabled>
  Delete
</Button>
```

**Code props with no Figma property**

| Prop | Note |
|---|---|
| `loading` | No loading design. Consider adding `State: Loading` or a boolean in Figma. |
| `type` | Behavior only, so it needs no Figma property. |
| `onClick` | Behavior only. You could add `onClick={() => {}}` to the example, but it would appear in every snippet. |

`disabled` has no property of its own but is covered by `State=Disabled`, and `children` is covered by `Label`.

**Figma properties with no matching prop**

Every Figma property is used, but some don't map one-to-one:
- **`State`:** there is no `state` prop. `Disabled` becomes `disabled`, while `Default` and `Hover` have no code equivalent (I assume hover is handled in CSS).
- **`Has icon`:** there is no `hasIcon` prop. It controls whether `icon` is passed.

**Check before publishing**
- **Icons:** the icon components need their own Code Connect mappings. Otherwise the `icon={...}` part of the snippet won't be usable code.
- **Import:** I assumed `Button` is a named export. If consumers import it from a package or alias, add `imports: ["import { Button } from '@/components/Button'"]` next to `props`, using your actual path.
- **Names:** property and option names must match Figma exactly, including capitalization.

I haven't run this. Run `npx figma connect parse` to check it locally, then `npx figma connect publish` with your Figma access token.
