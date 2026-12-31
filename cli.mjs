#!/usr/bin/env node
import { loadKernel } from './index.mjs';
const k = await loadKernel();
console.log(JSON.stringify({ ok: true, fuse_x: k.gpu_fusion_speedup(33, 576, 60, 44, 12), vram_mb: k.shader_lut_elim_vram_mb(64n, 4n, 2n, 3840n, 2160n, 3n), ggx_err: k.shader_analytic_ggx_err(0.5, 0.5), waste_mo: k.gpu_cloud_waste_usd_month(64, 3.5, 80, 240) }));
