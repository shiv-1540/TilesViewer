import { Component } from '@angular/core';

@Component({
  selector: 'app-file-loader',
  imports: [],
  templateUrl: './file-loader.html',
  styleUrl: './file-loader.scss',
})
export class FileLoader {
  onFolderUpload(event: any) {
    const files = event.target.files;
    // console.log('Uploaded files:', files);
  }
}
