import { inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Meta } from '@angular/platform-browser';

export function setSeo(title: string, description: string, t: Title, m: Meta) {
  // const t = inject(Title);
  // const m = inject(Meta);
  t.setTitle(title);
  if (description) {
    m.updateTag({ name: 'description', content: description });
  }
}
