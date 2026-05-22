import { Component, OnInit, OnDestroy } from '@angular/core';
import * as Cesium from 'cesium';

@Component({
  selector: 'app-viewer',
  standalone: true,
  template: `<div id="viewerContainer" style="width:100%; height:98vh;"></div>`
})
export class ViewerComponent implements OnInit, OnDestroy {

  viewer!: Cesium.Viewer;
  handler!: Cesium.ScreenSpaceEventHandler;

  async ngOnInit() {
    this.initViewer();
    // await this.loadOsmBuildings();  
    await this.loadIonTiles();
    this.setupHoverHandler();
  }

  ngOnDestroy() {
    if (this.handler) this.handler.destroy();
    if (this.viewer) this.viewer.destroy();
  }

  initViewer() {
    this.viewer = new Cesium.Viewer('viewerContainer', {
      terrain: Cesium.Terrain.fromWorldTerrain(),
      animation: false,
      timeline: false
    });
  }


  async loadIonTiles() {
    Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJjMDY4MTI0MC0xYjlkLTQ2MzAtOTUzZi0zYzEyN2VkODkzMzciLCJpZCI6NDAxMjYxLCJpYXQiOjE3NzMxMzY4OTl9.CXPd82Qglf4N0HbgXG04G17C3p5DzrQUEcIasbX3dCk';

    let tileset = await Cesium.Cesium3DTileset.fromUrl(
      'assets/build1/tileset.json',
      // 'https://assets.cesium.com/1461/tileset.json'
      // 'https://assets.cesium.com/43978/tileset.json',
      // 'https://odacit.3d.strasbourg.eu/?X=4202809.067152987&Y=569643.4343519607&Z=4756560.960830855&heading=6.283185307179583&pitch=-0.8079999468861416&roll=6.283185307179586'      
      {
        maximumScreenSpaceError: 8,
        // maximumMemoryUsage: 2048,         
        skipLevelOfDetail: true,
        baseScreenSpaceError: 1024,
        skipScreenSpaceErrorFactor: 16,
        skipLevels: 1,
        immediatelyLoadDesiredLevelOfDetail: false,
        loadSiblings: false,
        cullWithChildrenBounds: true,
        progressiveResolutionHeightFraction: 0.5,
        debugShowBoundingVolume: true,
        cullRequestsWhileMoving: false,

        cacheBytes: 1024 * 1024 * 1024 * 1024*32,        
        maximumCacheOverflowBytes: 6 * 512 * 1024 * 1024*32, 
      }
    );
    // tileset.lruCache.maxBytesSize = 1.0 * 2 ** 30;  // ~1 GiB (default 0.4 GiB)
    // tileset.lruCache.minBytesSize = 2.0 * 2 ** 30;  // ~2 GiB (default 0.3 GiB)

    this.viewer.scene.primitives.add(tileset);

    await this.viewer.flyTo(tileset, {
      offset: new Cesium.HeadingPitchRange(
        0,                      // heading (0 = north)
        -0.5,                   // pitch (negative = look down)
        500                     // distance in meters (increase = more zoomed out)
      )
    });

    this.viewer.scene.requestRender();
  }

  setupHoverHandler() {
    this.handler = new Cesium.ScreenSpaceEventHandler(this.viewer.scene.canvas);
    let lastMove = 0;

    this.handler.setInputAction((movement: any) => {
      const now = Date.now();
      if (now - lastMove < 1000) return;
      lastMove = now;
      const picked = this.viewer.scene.pick(movement.endPosition);

      if (!picked) return;
      console.log('Picked:', picked);

      this.viewer.scene.requestRender();
    }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);
  }
}

