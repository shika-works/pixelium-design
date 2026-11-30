<script lang="ts" setup>
import type { CardCustomDraw } from '@pixelium/web-vue'

const customDraw: CardCustomDraw = (tools, state, refs) => {
	const { canvasPreprocess, getGlobalThemeColorString, setBorderPolygon } = tools
	const { wrapperRef, canvasRef } = refs
	const { pixelSize } = state
	const preprocessData = canvasPreprocess(wrapperRef, canvasRef)
	if (!preprocessData) {
		return
	}
	const { ctx, width, height } = preprocessData
	const p = pixelSize.value
	if (!p || p <= 0) return

	const borderColor = getGlobalThemeColorString('neutral', 9)
	const innerBorderColor = getGlobalThemeColorString('neutral', 7)
	const backgroundColor = getGlobalThemeColorString('neutral', 1)
	if (!backgroundColor || !borderColor || !innerBorderColor) return

	const p3 = p * 3
	const p4 = p * 4
	const p5 = p * 5
	const p6 = p * 6
	const p10 = p * 10
	const right4 = width - p4
	const right6 = width - p6
	const bottom4 = height - p4
	const bottom6 = height - p6

	const paint = (
		fill: string,
		rects: ReadonlyArray<readonly [number, number, number, number]>
	) => {
		ctx.fillStyle = fill
		for (const [x, y, w, h] of rects) ctx.fillRect(x, y, w, h)
	}

	paint(backgroundColor, [[p, p, width - 2 * p, height - 2 * p]])

	paint(borderColor, [
		[0, 0, width, p],
		[0, 0, p, height],
		[0, height - p, width, p],
		[width - p, 0, p, height],
		[p3, 0, p, p4],
		[0, p3, p4, p],
		[right4, 0, p, p4],
		[right4, p3, p4, p],
		[p3, bottom4, p, p4],
		[0, bottom4, p4, p],
		[right4, bottom4, p, p4],
		[right4, bottom4, p4, p]
	])

	paint(innerBorderColor, [
		[p3, p5, p3, p],
		[p5, p3, p, p3],
		[right6, p5, p3, p],
		[right6, p3, p, p3],
		[p3, bottom6, p3, p],
		[p5, bottom6, p, p3],
		[right6, bottom6, p3, p],
		[right6, bottom6, p, p3],
		[p5, p3, width - p10, p],
		[p5, bottom4, width - p10, p],
		[p3, p5, p, height - p10],
		[right4, p5, p, height - p10]
	])

	setBorderPolygon(
		`${p}px ${p}px,${width - p}px ${p}px,${width - p}px ${height - p}px,${p}px ${height - p}px`
	)
}
</script>

<template>
	<px-card :custom-draw="customDraw">
		<div class="wrapper">
			<p class="title">Title</p>
			<p class="sub">Description Description Description Description Description</p>
		</div>
	</px-card>
</template>

<style lang="css" scoped>
.title {
	font-size: 28px;
	line-height: 1.2;
	font-weight: 700;
}
.sub {
	margin: 6px 0 0;
	font-size: 13px;
	opacity: 0.65;
}
.wrapper {
	padding: 8px 0 8px 16px;
}
</style>
