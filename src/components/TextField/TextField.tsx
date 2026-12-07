import {
  useRef,
  useState,
  useMemo,
  useEffect,
  useCallback,
  forwardRef,
  memo,
} from "react";
import {
  View,
  TextInput,
  StyleSheet,
  Pressable,
  NativeSyntheticEvent,
  TextInputFocusEventData,
} from "react-native";
import { useSharedValue, withTiming, Easing } from "react-native-reanimated";

import {
  useMateriaColors,
  useMateriaTokens,
  useMateriaTypography,
} from "../../core";
import { TextFieldProps } from "./types";
import { getTextFieldColors } from "./utils";
import { CONTAINER_HEIGHT, webInputStyle } from "./const";
import { Icon } from "../Icon";
import { Tokens } from "../../core/theme/types";
import { TextFieldSupportingText } from "./TextFieldSupportingText";
import { TextFieldLabel } from "./TextFieldLabel";
import { TextFieldIndicator } from "./TextFieldIndicator";
import { TextFieldOutline } from "./TextFieldOutline";

const TextFieldComponent = forwardRef<TextInput, TextFieldProps>(
  (
    {
      mode = "filled",
      label,
      value,
      onChangeText,
      disabled = false,
      error = false,
      leadingIcon,
      trailingIcon,
      supportingText,
      style,
      containerStyle,
      inputStyle,
      labelStyle,
      onFocus,
      onBlur,
      placeholder,
      editable = true,
      selectionColor,
      accessibilityLabel,
      accessibilityHint,
      accessibilityState,
      ...props
    },
    ref,
  ) => {
    const colors = useMateriaColors();
    const tokens = useMateriaTokens();
    const typography = useMateriaTypography();

    const [isFocused, setIsFocused] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    const safeValue = value ?? "";
    const hasValue = safeValue.length > 0;
    const isPopulated = hasValue || isFocused;

    const internalRef = useRef<TextInput | null>(null);
    const setRefs = useCallback(
      (node: TextInput | null) => {
        internalRef.current = node;
        if (typeof ref === "function") {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      [ref],
    );

    const {
      containerColor,
      indicatorColorInactive,
      indicatorColorActive,
      labelColor,
      inputColor,
      supportingTextColor,
      iconColor,
      caretColor,
    } = useMemo(
      () =>
        getTextFieldColors(
          mode,
          colors,
          tokens,
          disabled,
          isFocused,
          error,
          isHovered,
        ),
      [mode, colors, tokens, disabled, isFocused, error, isHovered],
    );

    const styles = useMemo(() => createStyles(tokens), [tokens]);

    // lineHeight in TextInput causes caret jumping and layout shifts on empty inputs in React Native.
    const inputTypography = useMemo(
      () => ({ ...typography.bodyLarge, lineHeight: undefined }),
      [typography.bodyLarge],
    );

    const populateAnim = useSharedValue(isPopulated ? 1 : 0);
    const activeAnim = useSharedValue(isFocused ? 1 : 0);
    const labelWidth = useSharedValue(0);

    useEffect(() => {
      const bezier = Easing.bezier(...tokens.easing.standard);

      populateAnim.value = withTiming(isPopulated ? 1 : 0, {
        duration: tokens.duration.short3,
        easing: bezier,
      });
      activeAnim.value = withTiming(isFocused ? 1 : 0, {
        duration: tokens.duration.short3,
        easing: bezier,
      });
    }, [populateAnim, activeAnim, isPopulated, isFocused, tokens]);

    const handleFocus = (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
      setIsFocused(true);
      onFocus?.(e);
    };

    const handleBlur = (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
      setIsFocused(false);
      onBlur?.(e);
    };

    return (
      <View style={[styles.wrapper, style]}>
        <Pressable
          accessible={false}
          importantForAccessibility="no"
          style={[
            styles.container,
            {
              backgroundColor: containerColor,
            },
            containerStyle,
          ]}
          onPress={() => internalRef.current?.focus()}
          onHoverIn={() => setIsHovered(true)}
          onHoverOut={() => setIsHovered(false)}
          disabled={disabled}
        >
          {mode === "outlined" && (
            <TextFieldOutline
              populateAnim={populateAnim}
              activeAnim={activeAnim}
              labelWidth={labelWidth}
              indicatorColorInactive={indicatorColorInactive}
              indicatorColorActive={indicatorColorActive}
              hasLabel={!!label}
            />
          )}
          {leadingIcon && (
            <Icon
              source={leadingIcon}
              size={tokens.iconSize["24dp"]}
              color={iconColor}
              style={styles.leadingIcon}
              importantForAccessibility="no-hide-descendants"
              accessibilityElementsHidden={true}
            />
          )}

          <View style={styles.inputArea}>
            {label && (
              <TextFieldLabel
                label={label}
                populateAnim={populateAnim}
                labelColor={labelColor}
                labelStyle={labelStyle}
                labelWidth={labelWidth}
                mode={mode}
                hasLeadingIcon={!!leadingIcon}
              />
            )}

            <TextInput
              {...props}
              ref={setRefs}
              value={value}
              onChangeText={onChangeText}
              onFocus={handleFocus}
              onBlur={handleBlur}
              editable={!disabled && editable}
              placeholder={!label || isFocused ? placeholder : ""}
              placeholderTextColor={colors.onSurfaceVariant}
              cursorColor={caretColor}
              selectionColor={selectionColor ?? caretColor}
              style={[
                inputTypography,
                styles.input,
                mode === "outlined" && styles.inputOutlined,
                { color: inputColor },
                inputStyle,
              ]}
              accessibilityLabel={accessibilityLabel || label}
              accessibilityHint={accessibilityHint || supportingText}
              accessibilityState={{
                ...accessibilityState,
                disabled,
              }}
              aria-invalid={error}
            />
          </View>

          {trailingIcon && (
            <Icon
              source={trailingIcon}
              size={tokens.iconSize["24dp"]}
              color={iconColor}
              style={styles.trailingIcon}
              importantForAccessibility="no-hide-descendants"
              accessibilityElementsHidden={true}
            />
          )}

          {mode === "filled" && (
            <TextFieldIndicator
              activeAnim={activeAnim}
              indicatorColorInactive={indicatorColorInactive}
              indicatorColorActive={indicatorColorActive}
            />
          )}
        </Pressable>

        <TextFieldSupportingText
          supportingText={supportingText}
          supportingTextColor={supportingTextColor}
        />
      </View>
    );
  },
);

const createStyles = (tokens: Tokens) =>
  StyleSheet.create({
    wrapper: {
      width: "100%",
    },
    container: {
      height: CONTAINER_HEIGHT,
      flexDirection: "row",
      alignItems: "center",
      borderTopLeftRadius: tokens.shape.extraSmall,
      borderTopRightRadius: tokens.shape.extraSmall,
      paddingHorizontal: tokens.spacing.l,
    },
    inputArea: {
      flex: 1,
      height: "100%",
    },
    input: {
      flex: 1,
      paddingTop: tokens.spacing.xl,
      paddingBottom: tokens.spacing.s,
      margin: 0,
      paddingHorizontal: 0,
      textAlignVertical: "center",
      ...webInputStyle,
    },
    inputOutlined: {
      paddingTop: 0,
      paddingBottom: 0,
    },
    leadingIcon: {
      marginRight: tokens.spacing.m,
    },
    trailingIcon: {
      marginLeft: tokens.spacing.m,
    },
  });

export const TextField = memo(TextFieldComponent);
TextField.displayName = "TextField";
