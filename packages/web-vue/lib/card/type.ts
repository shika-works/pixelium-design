import type { ComputedRef, Ref, ShallowRef } from 'vue'
import type { NumberOrPercentage, RestAttrs } from '../share/type'

export type CardProps = {
	/**
	 * @property {string} [title]
	 * @version 0.2.0
	 */
	title?: string
	/**
	 * @property {'rect' | 'round'} [shape='round']
	 * @version 0.2.0
	 */
	shape?: 'rect' | 'round'
	/**
	 * @property {NumberOrPercentage | NumberOrPercentage[]} [borderRadius]
	 * @version 0.2.0
	 */
	borderRadius?: NumberOrPercentage | NumberOrPercentage[]
	/**
	 * @property {boolean} [bordered=true]
	 * @version 0.2.0
	 */
	bordered?: boolean
	/**
	 * @property {RestAttrs} [headerProps]
	 * @version 0.2.0
	 */
	headerProps?: RestAttrs
	/**
	 * @property {RestAttrs} [bodyProps]
	 * @version 0.2.0
	 */
	bodyProps?: RestAttrs
	/**
	 * @property {RestAttrs} [footerProps]
	 * @version 0.2.0
	 */
	footerProps?: RestAttrs
	/**
	 * @property {boolean} [closable=false]
	 * @version 0.2.0
	 */
	closable?: boolean
	/**
	 * @property {CardCustomDraw} [customDraw]
	 * @beta
	 * @version 0.2.3-alpha
	 */
	customDraw?: CardCustomDraw
}

/**
 * @beta
 */
export type CardCustomDrawTools = {
	/**
	 * @property {(theme: string, level: number) => RgbaColor | null} getGlobalThemeColor
	 * @version 0.2.3-alpha
	 */
	getGlobalThemeColor: typeof import('../share/util/color').getGlobalThemeColor
	/**
	 * @property {(theme: string, level: number) => string} getGlobalThemeColorString
	 * @version 0.2.3-alpha
	 */
	getGlobalThemeColorString: typeof import('../share/util/color').getGlobalThemeColorString
	/**
	 * @property {} canvasPreprocess
	 * @version 0.2.3-alpha
	 */
	canvasPreprocess: typeof import('../share/util/plot').canvasPreprocess
	/**
	 * @property {} drawRoundRect
	 * @version 0.2.3-alpha
	 */
	drawRoundRect: typeof import('../share/util/plot').drawRoundRect
	/**
	 * @property {} fillPolygon
	 * @version 0.2.3-alpha
	 */
	fillPolygon: typeof import('../share/util/plot').fillPolygon
	/**
	 * Sets the polygon points of the content layer's `clip-path`, in canvas coordinates.
	 * Pass an empty string to remove the clip.
	 * @property {(val: string) => void} setBorderPolygon
	 * @version 0.2.3-alpha
	 */
	setBorderPolygon: (val: string) => void
}

/**
 * @beta
 */
export type CardCustomDrawState = {
	/**
	 * @property {ComputedRef<Record<string, unknown>>} attrs
	 * @version 0.2.3-alpha
	 */
	attrs: ComputedRef<Record<string, unknown>>
	/**
	 * @property {ComputedRef<CardProps>} props
	 * @version 0.2.3-alpha
	 */
	props: ComputedRef<CardProps>
	/**
	 * @property {Readonly<Ref<number>>} pixelSize
	 * @version 0.2.3-alpha
	 */
	pixelSize: Readonly<Ref<number>>
	/**
	 * @property {ComputedRef<boolean>} darkMode
	 * @version 0.2.3-alpha
	 */
	darkMode: ComputedRef<boolean>
}

/**
 * @beta
 */
export type CardCustomDrawRefs = {
	/**
	 * @property {ShallowRef<HTMLDivElement | null>} wrapperRef
	 * @version 0.2.3-alpha
	 */
	wrapperRef: ShallowRef<HTMLDivElement | null>
	/**
	 * @property {ShallowRef<HTMLCanvasElement | null>} canvasRef
	 * @version 0.2.3-alpha
	 */
	canvasRef: ShallowRef<HTMLCanvasElement | null>
}

export type CardCustomDraw = (
	tools: CardCustomDrawTools,
	state: CardCustomDrawState,
	refs: CardCustomDrawRefs
) => any

export type CardEvents = {
	/**
	 * @event close
	 * @version 0.2.0
	 * @param {MouseEvent} e
	 */
	close: [e: MouseEvent]
}

export type CardSlots = {
	/**
	 * @slot header
	 * @version 0.2.0
	 */
	header: {}
	/**
	 * @slot default
	 * @version 0.2.0
	 */
	default: {}
	/**
	 * @slot footer
	 * @version 0.2.0
	 */
	footer: {}
}
