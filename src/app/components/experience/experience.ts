import { Component } from '@angular/core';

interface JourneyEntry {
  readonly period: string;
  readonly title: string;
  readonly organization: string;
  readonly detail: string;
}

@Component({
  selector: 'app-experience',
  standalone: true,
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  protected readonly entries: readonly JourneyEntry[] = [
    {
      period: 'Expected July 2027',
      title: 'B.Tech, Computer Science Engineering',
      organization: 'Alliance University · Bengaluru',
      detail: 'Major in AI & Machine Learning · CGPA 8.3/10.00 (Semester VI)',
    },
    {
      period: '2021–2023',
      title: 'Class 12 · Karnataka State Board',
      organization: 'SDM PU College · Dakshina Kannada',
      detail: '93%',
    },
    {
      period: '2020–2021',
      title: 'Class 10 · ICSE',
      organization: 'The Paradise Residential School · Bengaluru',
      detail: '95.6%',
    },
  ];
}
