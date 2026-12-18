---
title: "StudioStyleGuideColor"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/StudioStyleGuideColor.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/StudioStyleGuideColor.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/StudioStyleGuideColor
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f1ce1b6ee9732ccd679b331ff4eeb562ac189c9445a8123649f0aa12298401ec
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StudioStyleGuideColor

An enum that lists color roles used by Studio themes, passed to
[`Class.StudioTheme:GetColor()`](../classes/StudioTheme.md) to retrieve the correct theme color for a given
UI element in a plugin.

- **Kind:** enum

## Description

Named color roles in Roblox Studio's theming system. Each item is a UI color
slot, not a literal color. Pass with [`Enum.StudioStyleGuideModifier`](StudioStyleGuideModifier.md) to
[`Class.StudioTheme:GetColor()`](../classes/StudioTheme.md) to get the active theme's [`Datatype.Color3`](../datatypes/Color3.md) so
plugin widgets adapt when the user switches Light/Dark themes.

## Items

- **MainBackground** (value 0) — The primary background color used by the toolbar and windows.
- **Titlebar** (value 1) — The color of windows' title bars.
- **Dropdown** (value 2) — The color of dropdown menus, like those found in the Properties window.
- **Tooltip** (value 3) — The background color of tooltips, like those seen when hovering over buttons on the toolbar or properties in the Properties window.
- **Notification** (value 4) — The background color of message box and dialog notification panels.
- **ScrollBar** (value 5) — The color of scrollbar handles, like those seen in the Explorer window.
- **ScrollBarBackground** (value 6) — The background color of scrollbars, like those seen in the Explorer window.
- **TabBar** (value 7) — The background color of the tab bar, like the one where the script editor is opened.
- **Tab** (value 8) — The color of tabs on the tab bar, like the ones opened when the script editor is opened.
- **FilterButtonDefault** (value 9) — The default background color of filter buttons in the Script Analysis widget.
- **FilterButtonHover** (value 10) — The background color of filter buttons in the Script Analysis widget when hovered.
- **FilterButtonChecked** (value 11) — The background color of filter buttons in the Script Analysis widget when they are in a checked (active) state.
- **FilterButtonAccent** (value 12) — The accent color drawn on the top and left edges of filter buttons in the Script Analysis widget.
- **FilterButtonBorder** (value 13) — The border color of filter buttons in the Script Analysis widget.
- **FilterButtonBorderAlt** (value 14) — The border color of filter buttons in the Script Analysis widget when they are hovered or checked.
- **RibbonTab** (value 15) — The color of a tab on the toolbar menu.
- **RibbonTabTopBar** (value 16) — The background color of the toolbar.
- **Button** (value 17) — The background color of clickable buttons.
- **MainButton** (value 18) — The background color of clickable buttons that are the primary action.
- **RibbonButton** (value 19) — The background color of buttons on the toolbar.
- **ViewPortBackground** (value 20) — The background color of the game viewport.
- **InputFieldBackground** (value 21) — The background color of input fields, like those found in the Explorer window.
- **Item** (value 22) — The background color of items listed in the Explorer and Properties windows.
- **TableItem** (value 23) — The background color of row items in table views such as the Game Settings window.
- **CategoryItem** (value 24) — The background color of category header items in the Properties widget.
- **GameSettingsTableItem** (value 25) — The color of items within tables in the settings window.
- **GameSettingsTooltip** (value 26) — The color of tooltips in the settings window.
- **EmulatorBar** (value 27) — The color of the bar shown when the mobile emulator is active.
- **EmulatorDropDown** (value 28) — The color of the device and physical size dropdowns in the emulator bar.
- **ColorPickerFrame** (value 29) — The background color of the color picker.
- **CurrentMarker** (value 30) — The color of the current-item marker, such as the blue selection indicator in the logout menu in the Light theme.
- **Border** (value 31) — The color of borders, like those found in the Properties window.
- **DropShadow** (value 32) — The color used for drop-shadow decorations on floating panels and menus.
- **Shadow** (value 33) — The color of shadows rendered under floating items like dropdowns.
- **Light** (value 34) — The light role color from the Qt widget palette, used for the lightest shading of 3D widget effects.
- **Dark** (value 35) — The dark role color from the Qt widget palette, used for the darkest shading of 3D widget effects.
- **Mid** (value 36) — The mid role color from the Qt widget palette, used between the button and dark shading for 3D widget effects.
- **MainText** (value 37) — The primary text color used throughout Studio's UI.
- **SubText** (value 38) — The color of secondary text such as status labels shown in the Team Create widget for offline users and place owners.
- **TitlebarText** (value 39) — The text color displayed in dock widget title bars and Ribbon tabs.
- **BrightText** (value 40) — The color of text displayed inside input fields and other high-contrast contexts.
- **DimmedText** (value 41) — The color of placeholder or dimmed text shown in empty input fields.
- **LinkText** (value 42) — The color of hyperlink text in Studio panels and documentation views.
- **WarningText** (value 43) — The color of warning messages, such as those displayed in the Output window.
- **ErrorText** (value 44) — The color of error messages, such as those displayed in the Output window.
- **InfoText** (value 45) — The color of informational messages, such as those displayed in the Output window.
- **SensitiveText** (value 46) — The color used to display sensitive information text, such as certain messages in the Output window.
- **ScriptSideWidget** (value 47) — The background color of the Script Editor's side gutter, which displays fold icons and breakpoint markers.
- **ScriptBackground** (value 48) — The background color of the Script Editor canvas.
- **ScriptText** (value 49) — The default text color for unclassified tokens in the Script Editor.
- **ScriptSelectionText** (value 50) — The foreground text color of the active text selection in the Script Editor.
- **ScriptSelectionBackground** (value 51) — The background color of the active text selection in the Script Editor.
- **ScriptFindSelectionBackground** (value 52) — The background color of text matched by the current find query in the Script Editor.
- **ScriptMatchingWordSelectionBackground** (value 53) — The background color of all occurrences of the word under the cursor highlighted as matching selections in the Script Editor.
- **ScriptOperator** (value 54) — The color of operator symbols in the Script Editor.
- **ScriptNumber** (value 55) — The color of numeric literals in the Script Editor.
- **ScriptString** (value 56) — The color of string literals in the Script Editor.
- **ScriptComment** (value 57) — The color of comment text in the Script Editor.
- **ScriptKeyword** (value 58) — The color of Lua reserved keywords that don't have a more specific color role in the Script Editor.
- **ScriptBuiltInFunction** (value 59) — The color of recognized built-in global identifiers in the Script Editor, including non-function globals.
- **ScriptWarning** (value 60) — The color of warning markers and underlines in the Script Editor.
- **ScriptError** (value 61) — The color of error markers and underlines in the Script Editor.
- **ScriptInformation** (value 62) — The color of informational diagnostic markers in the Script Editor.
- **ScriptHint** (value 63) — The color of hint diagnostic underlines and scrollbar markers in the Script Editor.
- **ScriptWhitespace** (value 64) — The color of rendered whitespace characters (spaces and tabs) when whitespace display is enabled in the Script Editor.
- **ScriptRuler** (value 65) — The color of the column ruler line displayed in the Script Editor when the ruler is enabled.
- **DocViewCodeBackground** (value 66) — The background color of inline code blocks in the Script Editor's documentation view.
- **DebuggerCurrentLine** (value 67) — The highlight color applied to the line currently paused on in the script debugger.
- **DebuggerErrorLine** (value 68) — The highlight color applied to a line that caused a debugger error or runtime exception.
- **DiffFilePathText** (value 69) — The text color of the file path displayed in the header row of a diff view.
- **DiffTextHunkInfo** (value 70) — The text color of hunk-info lines (the `@@` header rows) in the diff view.
- **DiffTextNoChange** (value 71) — The text color of unchanged context lines in the diff view.
- **DiffTextAddition** (value 72) — The text color of added lines in the diff view.
- **DiffTextDeletion** (value 73) — The text color of deleted lines in the diff view.
- **DiffTextSeparatorBackground** (value 74) — The background color of hunk-separator rows in the diff view text area.
- **DiffTextNoChangeBackground** (value 75) — The background color of unchanged context lines in the diff view.
- **DiffTextAdditionBackground** (value 76) — The background color of added lines in the diff view.
- **DiffTextDeletionBackground** (value 77) — The background color of deleted lines in the diff view.
- **DiffLineNum** (value 78) — The text color of line numbers in the diff view gutter.
- **DiffLineNumSeparatorBackground** (value 79) — The background color of line-number cells in the diff gutter for hunk-separator rows.
- **DiffLineNumNoChangeBackground** (value 80) — The background color of line-number cells in the diff gutter for unchanged lines.
- **DiffLineNumAdditionBackground** (value 81) — The background color of line-number cells in the diff gutter for added lines.
- **DiffLineNumDeletionBackground** (value 82) — The background color of line-number cells in the diff gutter for deleted lines.
- **DiffFilePathBackground** (value 83) — The background color of the file-path header row in a diff view.
- **DiffFilePathBorder** (value 84) — The border color of the file-path header row in a diff view.
- **ChatIncomingBgColor** (value 85) — The background color of incoming messages in the Studio chat widget.
- **ChatIncomingTextColor** (value 86) — The text color of incoming messages in the Studio chat widget.
- **ChatOutgoingBgColor** (value 87) — The background color of outgoing messages in the Studio chat widget.
- **ChatOutgoingTextColor** (value 88) — The text color of outgoing messages in the Studio chat widget.
- **ChatModeratedMessageColor** (value 89) — The color used to display moderated or filtered messages in the Studio chat widget.
- **Separator** (value 90) — The color of separator lines that divide sections within Studio panels.
- **ButtonBorder** (value 91) — The border color of standard clickable buttons.
- **ButtonText** (value 92) — The label text color of standard clickable buttons.
- **InputFieldBorder** (value 93) — The border color of text input fields throughout Studio.
- **CheckedFieldBackground** (value 94) — The background color of checkbox and checked-state input fields.
- **CheckedFieldBorder** (value 95) — The border color of checkbox and checked-state input fields.
- **CheckedFieldIndicator** (value 96) — The color of the check mark or indicator drawn inside a checked input field.
- **HeaderSection** (value 97) — The background color of section header rows in Studio widgets such as the Properties window.
- **Midlight** (value 98) — The midlight role color from the Qt widget palette, used between the button and light shading for 3D widget effects.
- **StatusBar** (value 99) — The color of the status bar shown at the bottom of Studio, if it is visible.
- **DialogButton** (value 100) — The background color of standard buttons in modal dialog boxes.
- **DialogButtonText** (value 101) — The label text color of standard buttons in modal dialog boxes.
- **DialogButtonBorder** (value 102) — The border color of standard buttons in modal dialog boxes.
- **DialogMainButton** (value 103) — The background color of the primary action button (such as OK or Save) in modal dialog boxes.
- **DialogMainButtonText** (value 104) — The label text color of the primary action button in modal dialog boxes.
- **InfoBarWarningBackground** (value 105) — The background color of the warning bar that appears at the top of a widget to surface important notices.
- **InfoBarWarningText** (value 106) — The text color of warning messages inside the info bar warning strip.
- **ScriptEditorCurrentLine** (value 107) — The background highlight color applied to the line containing the cursor in the Script Editor.
- **ScriptMethod** (value 108) — The color of function-call target identifiers in the Script Editor, including bare functions and indexed methods.
- **ScriptProperty** (value 109) — The color of property name identifiers in the Script Editor.
- **ScriptNil** (value 110) — The color of the `nil` literal in the Script Editor.
- **ScriptBool** (value 111) — The color of boolean literals (`true` and `false`) in the Script Editor.
- **ScriptFunction** (value 112) — The color of the `function` keyword token in the Script Editor.
- **ScriptLocal** (value 113) — The color of the `local` keyword in the Script Editor.
- **ScriptSelf** (value 114) — The color of the `self` identifier in the Script Editor.
- **ScriptLuauKeyword** (value 115) — The color of Luau-specific keywords (such as type annotation keywords) in the Script Editor.
- **ScriptFunctionName** (value 116) — The color of function name identifiers in the Script Editor.
- **ScriptTodo** (value 117) — The highlight color applied to TODO annotations in script comments.
- **ScriptBracket** (value 118) — The color of parentheses, braces, and square brackets in the Script Editor.
- **AttributeCog** (value 119) — The color of the attribute cog icon shown in the Properties widget.
- **AICOOverlayText** (value 128) — The text color used inside the AI companion (AICO) overlay panel.
- **AICOOverlayButtonBackground** (value 129) — The background color of buttons in the AI companion (AICO) overlay panel.
- **AICOOverlayButtonBackgroundHover** (value 130) — The background color of buttons in the AI companion (AICO) overlay panel when hovered.
- **AICOOverlayButtonBackgroundPressed** (value 131) — The background color of buttons in the AI companion (AICO) overlay panel when pressed.
- **OnboardingCover** (value 132) — The overlay color used to dim non-focused areas during onboarding flows.
- **OnboardingHighlight** (value 133) — The highlight color used to draw attention to a UI element during onboarding flows.
- **OnboardingShadow** (value 134) — The shadow color used beneath highlighted elements during onboarding flows.
- **BreakpointMarker** (value 136) — The color of the breakpoint marker shown in the script editor gutter.
- **DiffLineNumHover** (value 137) — The text color of line numbers in the diff gutter when hovered.
- **DiffLineNumSeparatorBackgroundHover** (value 138) — The background color of line-number cells in the diff gutter for hunk-separator rows when hovered.
