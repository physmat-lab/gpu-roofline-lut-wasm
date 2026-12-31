import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadKernel } from './index.mjs';
const mod = new WebAssembly.Module(fs.readFileSync(new URL('./gpu_roofline_lut_wasm.wasm', import.meta.url)));
assert.equal(WebAssembly.Module.imports(mod).length, 0, '0 imports');
const k = await loadKernel();
assert.ok(k.gpu_fusion_speedup(33, 576, 60, 44, 12) > 3.5); assert.ok(k.shader_lut_elim_vram_mb(64n, 4n, 2n, 3840n, 2160n, 3n) > 190); assert.ok(k.shader_analytic_ggx_err(0.5, 0.5) < 0.005); assert.ok(k.gpu_cloud_waste_usd_month(64, 3.5, 80, 240) > 100000);
console.log('PASS: gpu_roofline_lut_wasm 0-import WASM32 verified');
