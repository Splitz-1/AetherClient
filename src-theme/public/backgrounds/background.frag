#version 330

// Uniforms
layout(std140) uniform ThemeBackgroundData {
    float time;
    vec2 mouse;
    vec2 resolution;
};

// Output color
out vec4 fragColor;

// Hash / noise helpers
float hash(float n) {
    return fract(sin(n) * 43758.5453);
}

float hash2(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
        mix(hash2(i),           hash2(i + vec2(1.0, 0.0)), u.x),
        mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), u.x),
        u.y
    );
}

// Subtle star field
float stars(vec2 uv, float density) {
    vec2 grid = floor(uv * density);
    vec2 local = fract(uv * density) - 0.5;
    float r = hash2(grid);
    float brightness = smoothstep(0.48, 0.5, r);
    float dist = length(local);
    return brightness * smoothstep(0.08, 0.0, dist);
}

// Soft nebula / mist layer
vec3 nebula(vec2 uv) {
    float t = time * 0.04;
    float n1 = noise(uv * 2.5 + vec2(t, t * 0.6));
    float n2 = noise(uv * 4.0 - vec2(t * 0.8, t));
    float n3 = noise(uv * 1.2 + vec2(0.0, t * 0.3));

    float mask = n1 * 0.5 + n2 * 0.3 + n3 * 0.2;
    mask = smoothstep(0.35, 0.75, mask);

    // Aether palette: deep navy → sky blue → pale cyan
    vec3 col1 = vec3(0.04, 0.08, 0.18);  // deep navy
    vec3 col2 = vec3(0.12, 0.28, 0.55);  // mid blue
    vec3 col3 = vec3(0.35, 0.65, 0.90);  // sky blue

    vec3 nebColor = mix(col1, col2, mask);
    nebColor = mix(nebColor, col3, mask * mask * 0.4);
    return nebColor * 0.45;
}

// Horizon glow
vec3 horizonGlow(vec2 uv) {
    float horizon = 1.0 - smoothstep(0.0, 0.55, uv.y);
    vec3 glowColor = vec3(0.18, 0.45, 0.85);
    return glowColor * horizon * 0.18;
}

void main() {
    vec2 uv = gl_FragCoord.xy / resolution.xy;
    uv.x *= resolution.x / resolution.y;

    // Base deep-space gradient: very dark navy at top, slightly lighter at bottom
    vec3 topColor    = vec3(0.02, 0.04, 0.10);
    vec3 bottomColor = vec3(0.05, 0.10, 0.22);
    vec3 color = mix(topColor, bottomColor, uv.y);

    // Nebula mist
    color += nebula(uv);

    // Horizon glow
    color += horizonGlow(uv);

    // Star field — two layers for depth
    float s1 = stars(uv, 80.0);
    float s2 = stars(uv * 1.3 + vec2(0.17, 0.43), 120.0);
    vec3 starColor = vec3(0.85, 0.92, 1.0);
    color += starColor * (s1 * 0.9 + s2 * 0.5);

    // Subtle vignette
    vec2 centered = uv - vec2(resolution.x / resolution.y * 0.5, 0.5);
    float vignette = 1.0 - smoothstep(0.4, 1.1, length(centered));
    color *= mix(0.55, 1.0, vignette);

    fragColor = vec4(color, 1.0);
}
