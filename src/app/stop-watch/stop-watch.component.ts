import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-stop-watch',
  imports: [CommonModule, FormsModule],
  templateUrl: './stop-watch.component.html',
  styleUrl: './stop-watch.component.scss',
})
export class StopWatchComponent {
  elapsedTime = 0;
  isRunning = false;
  intervalRef: any;

  private start() {
    this.isRunning = true;
    this.intervalRef = setInterval(() => {
      this.elapsedTime += 0.1;
    }, 100);
  }

  startStop() {
    this.isRunning ? this.stop() : this.start();
  }
  private stop() {
    this.isRunning = false;
    clearInterval(this.intervalRef);
  }

  reset() {
    this.isRunning = false;
    clearInterval(this.intervalRef);
    this.elapsedTime = 0;
  }
}
