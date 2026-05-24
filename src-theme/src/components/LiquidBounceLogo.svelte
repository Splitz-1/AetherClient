<script lang="ts">
    export let width = "260px";
    export let height = "60px";
    export let badgeFill = "var(--accent-color)";
    export let badgeTextFill = "var(--text-color)";
    export let badgeGroupClass = "";
</script>

<!--
    Aether Client logo — pixel-art cloud + wordmark, transparent background.
    Cloud is built from axis-aligned rects (no curves/ellipses).
    Badge slot kept for AnimatedLogo gradient compat.
-->
<svg
    class="aether-logo"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 260 60"
    aria-label="Aether Client"
    style={`width: ${width}; height: ${height};`}
>
    <defs>
        <slot name="defs" />
    </defs>

    <!--
        Pixel cloud — 32×20 pixel grid, each "pixel" = 1.5×1.5 SVG units
        Origin: x=2, y=18  (centres the cloud in the 60px tall space)
        Palette:
          highlight  #f0f4ff
          mid        #a0d4ff
          base       #7eb8f7  (= badgeFill at runtime)
          shadow     #5a9fd4
    -->

    <!-- ── Row 0 (top of left bump) ── -->
    <rect x="11"  y="18"   width="6"  height="1.5" fill="#a0d4ff"/>

    <!-- ── Row 1 ── -->
    <rect x="9.5" y="19.5" width="9"  height="1.5" fill="#a0d4ff"/>
    <!-- highlight pixel -->
    <rect x="11"  y="19.5" width="1.5" height="1.5" fill="#f0f4ff"/>

    <!-- ── Row 2 — left bump full, right bump starts ── -->
    <rect x="8"   y="21"   width="10.5" height="1.5" fill="#f0f4ff"/>
    <rect x="23"  y="21"   width="7.5"  height="1.5" fill="#a0d4ff"/>

    <!-- ── Row 3 — full width ── -->
    <rect x="6.5" y="22.5" width="12"  height="1.5" fill="#f0f4ff"/>
    <rect x="18.5" y="22.5" width="13.5" height="1.5" fill="#f0f4ff"/>
    <!-- right bump highlight -->
    <rect x="24.5" y="22.5" width="1.5" height="1.5" fill="#f0f4ff"/>

    <!-- ── Row 4 ── -->
    <rect x="5"   y="24"   width="28"  height="1.5" fill="#f0f4ff"/>

    <!-- ── Row 5 ── -->
    <rect x="5"   y="25.5" width="28"  height="1.5" fill="#a0d4ff"/>

    <!-- ── Row 6 ── -->
    <rect x="5"   y="27"   width="28"  height="1.5" fill={badgeFill}/>

    <!-- ── Row 7 ── -->
    <rect x="5"   y="28.5" width="28"  height="1.5" fill={badgeFill}/>

    <!-- ── Row 8 — bottom body ── -->
    <rect x="6.5" y="30"   width="25"  height="1.5" fill={badgeFill}/>

    <!-- ── Row 9 — shadow edge ── -->
    <rect x="8"   y="31.5" width="22"  height="1.5" fill="#5a9fd4"/>

    <!-- ── Row 10 — bottom taper ── -->
    <rect x="9.5" y="33"   width="19"  height="1.5" fill="#5a9fd4"/>

    <!-- ── Wordmark ── -->
    <!-- "AETHER" large -->
    <g fill="#f0f4ff"
       font-family="Inter, system-ui, sans-serif"
       font-weight="700"
       font-size="26"
       letter-spacing="1">
        <text x="44" y="33">AETHER</text>
    </g>

    <!-- "CLIENT" small accent -->
    <g fill={badgeFill}
       font-family="Inter, system-ui, sans-serif"
       font-weight="500"
       font-size="10"
       letter-spacing="3.5">
        <text x="46" y="46">CLIENT</text>
    </g>

    <!-- Badge / underline slot -->
    <g class={badgeGroupClass}>
        <rect x="44" y="50" width="162" height="1.5" rx="0.75" fill={badgeFill} opacity="0.55"/>
    </g>
</svg>

<style>
    .aether-logo {
        display: block;
        flex: 0 0 auto;
        overflow: visible;
    }
</style>
