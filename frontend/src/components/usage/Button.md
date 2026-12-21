
Component Props Reference


Prop	Options / Type	Default	Description
variant	'primary' | 'secondary' | 'blue' | 'green' | 'red' | 'yellow' | 'outline' | 'ghost'	'primary'	Controls the background, border, text color, and focus ring tokens.
size	'sm' | 'md' | 'lg'	'md'	Sets fixed height (32px, 40px, 48px), padding, and font size.
shape	'rounded' | 'pill' | 'square'	'rounded'	Controls border radius (6px, 9999px, or 0).
leftIcon	React.ReactNode	undefined	Renders an icon before the button label.
rightIcon	React.ReactNode	undefined	Renders an icon after the button label.
isLoading	boolean	false	Disables the button, sets aria-busy="true", and displays a spinner.
loadingText	string	undefined	Optional label displayed alongside the spinner when isLoading is true.
fullWidth	boolean	false	Stretches the button to 100% of its parent container's width.
disabled	boolean	false	Greys out the button (opacity: 0.55) and blocks click events.
type	'button' | 'submit' | 'reset'	'button'	Sets HTML button behavior; defaults to 'button' to prevent accidental form submits.
className	string	''	Appends custom CSS classes alongside the generated .btn--* classes.
...props	React.ButtonHTMLAttributes<HTMLButtonElement>	—	Forwards any standard HTML attribute (onClick, aria-label, id, data-*).


Color Variant Guide


Variant	Best Used For	Example Label
primary	Main page or form call-to-action	"Save Changes", "Submit"
secondary	Neutral actions alongside a primary button	"Cancel", "Back"
blue	Informational actions, links, or secondary highlights	"View Details", "Sync"
green	Positive confirmations, approvals, or completions	"Approve", "Complete"
red	Destructive or irreversible actions	"Delete", "Remove"
yellow	Warnings, pauses, or actions requiring caution	"Archive", "Pause"
outline	Medium-emphasis actions with a visible border	"Filter", "Export"
ghost	Low-emphasis toolbar icons or inline actions	"Skip", "Dismiss"
