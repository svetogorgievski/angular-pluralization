import {
    ApplicationConfig,
    provideZoneChangeDetection,
    inject
} from '@angular/core';
import {provideHttpClient} from "@angular/common/http";
import {provideTranslateCompiler, provideTranslateService, TranslateService} from "@ngx-translate/core";
import {provideTranslateHttpLoader} from "@ngx-translate/http-loader";
import { TranslateMessageFormatCompiler } from "ngx-translate-messageformat-compiler";

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideHttpClient(),
    provideTranslateService({
      lang: 'en',
      fallbackLang: 'en',
      loader: provideTranslateHttpLoader({
        prefix: '/i18n/',
        suffix: '.json'
      }),
      compiler: provideTranslateCompiler(TranslateMessageFormatCompiler)
    }),
  ]
};
