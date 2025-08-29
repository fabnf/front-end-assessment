import { Component, inject, input, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgGridModule } from 'ag-grid-angular';
import {
  ColDef,
  GridApi,
  GridReadyEvent,
  ICellRendererParams,
} from 'ag-grid-community';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { PlaylistStore } from '../../store/store';
import { PlaylistItem } from '../../models/model';
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';

// Register all community modules
ModuleRegistry.registerModules([AllCommunityModule]);

@Component({
  selector: 'app-playlist',
  standalone: true,
  imports: [CommonModule, AgGridModule, MatCardModule, MatButtonModule],
  templateUrl: './playlist.html',
  styleUrls: ['./playlist.scss'],
})
export class PlaylistComponent {
  store = inject(PlaylistStore);
  rowData: PlaylistItem[] = [];
  viewMode = input.required<'grid' | 'cards'>(); // input signal from parent

  columnDefs: ColDef[] = [
    {
      field: 'artwork',
      headerName: 'Artwork',
      flex: 1,
      cellRenderer: (params: ICellRendererParams<PlaylistItem>) =>
        `<img src="${params.value}" width="60" height="60"/>`,
    },

    { field: 'name', headerName: 'Playlist Name', flex: 1 },
    { field: 'curator_name', headerName: 'Curator Name', flex: 1 },
    { field: 'kind', headerName: 'Kind', flex: 1 },

    {
      field: 'url',
      headerName: 'Link',
      flex: 2,
      cellRenderer: (params: ICellRendererParams<PlaylistItem>) =>
        `<a href="${params.value}" target="_blank">Open</a>`,
    },
  ];

  defaultColDef: ColDef = {
    flex: 1,
    resizable: true,
    sortable: true,
  };

  private gridApi!: GridApi;

  loading = computed(() => this.store.loading());
  playlist = computed(() => this.store.playlists());

  constructor() {
    effect(() => {
      this.rowData = this.playlist()?.content || [];
    });
  }

  onGridReady(params: GridReadyEvent) {
    this.gridApi = params.api;
    setTimeout(() => this.gridApi.sizeColumnsToFit(), 0);
  }
}
