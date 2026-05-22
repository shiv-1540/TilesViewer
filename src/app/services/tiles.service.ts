import { Injectable } from '@angular/core';
import * as Cesium from 'cesium';

@Injectable({
  providedIn: 'root',
})
export class TilesService {
   async loadTiles(url: string): Promise<Cesium.Cesium3DTileset> {
    return await Cesium.Cesium3DTileset.fromUrl(url);
  }
}
