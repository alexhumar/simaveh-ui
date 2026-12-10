import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

/** Indicador de carga centrado. */
@Component({
  selector: 'app-page-loader',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatProgressSpinner],
  templateUrl: './page-loader.html',
  styleUrl: './page-loader.css',
})
export class PageLoader {}
