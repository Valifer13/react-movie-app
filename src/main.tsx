import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./index.css";
import { RouterProvider } from 'react-router';
import { router } from './routes';

import $ from "jquery";
import _ from "lodash";
import Dropzone from "dropzone";
import noUiSlider from "nouislider";
import DataTable from "datatables.net";
import { Calendar } from "vanilla-calendar-pro";
import { MovieProvider } from './contexts/MovieContext';
window.$ = $;
window.jQuery = $;
window._ = _;
window.Dropzone = Dropzone;
window.noUiSlider = noUiSlider;
window.DataTable = DataTable;
window.VanillaCalendarPro = Calendar;

import("preline").then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <MovieProvider>
        <RouterProvider router={router} />
      </MovieProvider>
    </StrictMode>,
  )
})
