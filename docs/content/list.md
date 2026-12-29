# List

Lists are continuous, vertical indexes of text or images. They present multiple line items in a vertical format.

<!-- SLOT: DEMO_MAIN -->

## Usage

Import the `List` component from `@materiakit/react-native` to build vertical lists. The `List.Item` sub-component is used to render individual rows:

```tsx
import { List } from "@materiakit/react-native";

export const Example = () => (
  <List variant="segmented">
    <List.Item headline="Item 1" />
    <List.Item headline="Item 2" />
  </List>
);
```

## Variants

Lists can be displayed in standard or segmented formats to suit different organizational needs.

### Standard

The default unstyled list format, suitable for continuous vertical collections.

<!-- SLOT: DEMO_STANDARD -->

```tsx
<List variant="standard">
  <List.Item headline="Standard Item 1" />
  <List.Item headline="Standard Item 2" />
</List>
```

### Segmented

A segmented list that visually groups items together with subtle surface backgrounds and rounded corners. Suitable for settings screens and grouped preferences.

<!-- SLOT: DEMO_SEGMENTED -->

```tsx
<List variant="segmented">
  <List.Item headline="Segmented Item 1" />
  <List.Item headline="Segmented Item 2" />
</List>
```

## Content Slots

List items can be customized with leading and trailing content, as well as secondary supporting text.

Use `leadingContent` and `trailingContent` to embed icons, switches, or avatars, and `supportingText` for descriptive secondary information.

<!-- SLOT: DEMO_CONTENT -->

```tsx
<List variant="segmented">
  <List.Item
    headline="Wi-Fi"
    supportingText="Connected to Network"
    leadingContent={<Icon source="wifi-rounded" />}
    trailingContent={<Switch value={true} onValueChange={() => {}} />}
  />
  <List.Item
    headline="Bluetooth"
    supportingText="Off"
    leadingContent={<Icon source="bluetooth-rounded" />}
    trailingContent={<Switch value={false} onValueChange={() => {}} />}
  />
</List>
```

This example uses `"wifi-rounded"` and `"bluetooth-rounded"`, which are not part of the built-in icon set. Register them in your icon registry before using the snippet, as described in [Iconography](/about/iconography).

## List Props

The `List` component accepts the following properties:

### children

`ReactNode`

The content elements of the list, typically one or more `List.Item` components.

### variant

`ListVariant`

Defines the visual variant of the list. Accepts `"standard"` or `"segmented"`.

Default value: `"standard"`

### style

`StyleProp<ViewStyle>`

Custom view styles applied to the outer list container.

## List.Item Props

The `List.Item` component accepts the following properties:

### headline

`string`

The primary text label of the list item.

### supportingText

`string`

Secondary descriptive text displayed below the headline.

### leadingContent

`ReactNode`

Component or element displayed at the start of the item, such as an icon, checkbox, or avatar.

### trailingContent

`ReactNode`

Component or element displayed at the end of the item, such as a switch, icon, or value text.

## Inherited Props

`ListProps` extends `Omit<ViewProps, "style" | "children">`, so the `List` container accepts standard React Native view props such as `testID` and accessibility attributes. Its `accessibilityRole` defaults to `"list"`.

`ListItemProps` extends `Omit<TouchableRippleProps, "children">`, providing full support for standard touch interaction and accessibility properties such as `onPress`, `onLongPress`, `disabled`, and `accessibilityLabel`. The inherited `pressDelay` prop sets the delay before the ripple appears, which helps prevent accidental ripples while scrolling long lists. See [TouchableRipple](/components/touchable-ripple) for all inherited props.

## Types

Type definitions associated with the `List` and `List.Item` components:

### ListVariant

Union type representing available list visual variants.

```typescript
type ListVariant = "standard" | "segmented";
```

### ListProps

Properties accepted by the parent `List` component.

```typescript
interface ListProps extends Omit<ViewProps, "style" | "children"> {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  variant?: ListVariant;
}
```

### ListItemProps

Properties accepted by `List.Item`.

```typescript
interface ListItemProps extends Omit<TouchableRippleProps, "children"> {
  headline: string;
  supportingText?: string;
  leadingContent?: ReactNode;
  trailingContent?: ReactNode;
}
```
