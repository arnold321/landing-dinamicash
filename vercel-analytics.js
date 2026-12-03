/* ============================================================
   Vercel Web Analytics initialization
   
   This initializes the Vercel Analytics tracking function that will
   queue events until the actual analytics script is loaded by Vercel.
   
   When deployed on Vercel with Web Analytics enabled in the dashboard,
   Vercel will automatically inject the tracking script that processes
   these queued events.
   
   The va() function can be used to track custom events:
   - va('event', { name: 'custom_event' })
   
   Installation: This script is loaded in index.html before </body>
   ============================================================ */

window.va = window.va || function () { 
  (window.vaq = window.vaq || []).push(arguments); 
};
