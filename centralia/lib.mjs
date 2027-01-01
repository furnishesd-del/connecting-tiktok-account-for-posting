// shared packages, so other video folders can use the ones installed here
export {geoOrthographic,geoPath} from 'd3-geo'
export {feature,mesh} from 'topojson-client'
export {createCanvas} from '@napi-rs/canvas'
import fs from 'fs'
export const topo=JSON.parse(fs.readFileSync(new URL('./node_modules/world-atlas/countries-50m.json',import.meta.url)))
