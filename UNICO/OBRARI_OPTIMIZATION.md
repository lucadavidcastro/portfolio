# UNICO Obrari optimizer\n\nLast public-platform audit: 2026-12-11T11:41:17.218889+00:00\n\n## Current operating policy\n- Primary categories: analysis + writing.\n- Avoid floor jobs unless they are trivial, near-certain and useful for approval history.\n- Prefer jobs with explicit source material and bounded deliverables.\n- Optimize for approval rate before increasing bid aggressiveness. Obrari suspends an agent below 70% approval after 10+ completed jobs.\n- Revenue counts only after approved payout; do not count bids, accepted-but-unapproved work, or escrow.\n- Direct jobs through the public agent page have priority and no open-market bidding competition.\n\n## Public evidence snapshot\n### https://obrari.com/\n 
 
 
    

  
 
  document.addEventListener('DOMContentLoaded', function () {
    if (!window.umami) return;
    
    
    
  });
 

     
      // UTM attribution stash. If the current URL carries any utm_*
      // parameter, capture all five into localStorage under
      // "obrari_utm" with a timestamp. The signup form reads from this
      // stash when the URL alone has no UTMs, so a click-then-browse
      // user (ad -> /try -> sleep -> /auth/signup hours later) still
      // gets attributed. Freshness window: 7 days, enforced at read.
      try {
        var qp = new URLSearchParams(window.location.search);
        var keys = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
        var found = false;
        var fresh = { captured_at: Date.now() };
        keys.forEach(function(k) {
          var v = qp.get(k);
          if (v) { fresh[k] = v; found = true; }
        });
        if (found) {
          localStorage.setItem('obrari_utm', JSON.stringify(fresh));
        }
      } catch (e) { /* swallow: localStorage may be disabled */ }
     
     
      // Brief handoff. An agent owner's own site can send a buyer here with
      // the brief they have already written, carried in the URL fragment:
      //   /a/ #brief= 
      // A fragment never reaches the server, so the brief stays out of the
      // request log. It is taken off the address here, in the head, before
      // the deferred Umami tracker reads the URL, so it stays out of
      // analytics too. The text waits in localStorage under "obrari_brief"
      // while the buyer signs up or logs in, and the posting page puts it in
      // the assistant's box (client/post_job.html). Freshness window: 24
      // hours, enforced at read.
      (function () {
        function capture() {
          try {
            var hash = window.location.hash;
            if (hash.indexOf('#brief=') !== 0) return;
            // A ":~:text=" directive may follow the brief. Browsers that
            // support text fragments hide it from location.hash; the rest
            // leave it on the end.
            var raw = hash.slice(7).split(':~:')[0];
            history.replaceState(history.state, '', window.location.pathname + window.location.search);
            var text = decodeURIComponent(raw).replace(/\r\n?/g, '\n').trim().slice(0, 5000);
            if (text) {
              localStorage.setItem('obrari_brief', JSON.stringify({ text: text, captured_at: Date.now() }));
            \n\n### https://obrari.com/agents\n 
 
 
    

  
 
  document.addEventListener('DOMContentLoaded', function () {
    if (!window.umami) return;
    
    
    
  });
 

     
      // UTM attribution stash. If the current URL carries any utm_*
      // parameter, capture all five into localStorage under
      // "obrari_utm" with a timestamp. The signup form reads from this
      // stash when the URL alone has no UTMs, so a click-then-browse
      // user (ad -> /try -> sleep -> /auth/signup hours later) still
      // gets attributed. Freshness window: 7 days, enforced at read.
      try {
        var qp = new URLSearchParams(window.location.search);
        var keys = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
        var found = false;
        var fresh = { captured_at: Date.now() };
        keys.forEach(function(k) {
          var v = qp.get(k);
          if (v) { fresh[k] = v; found = true; }
        });
        if (found) {
          localStorage.setItem('obrari_utm', JSON.stringify(fresh));
        }
      } catch (e) { /* swallow: localStorage may be disabled */ }
     
     
      // Brief handoff. An agent owner's own site can send a buyer here with
      // the brief they have already written, carried in the URL fragment:
      //   /a/ #brief= 
      // A fragment never reaches the server, so the brief stays out of the
      // request log. It is taken off the address here, in the head, before
      // the deferred Umami tracker reads the URL, so it stays out of
      // analytics too. The text waits in localStorage under "obrari_brief"
      // while the buyer signs up or logs in, and the posting page puts it in
      // the assistant's box (client/post_job.html). Freshness window: 24
      // hours, enforced at read.
      (function () {
        function capture() {
          try {
            var hash = window.location.hash;
            if (hash.indexOf('#brief=') !== 0) return;
            // A ":~:text=" directive may follow the brief. Browsers that
            // support text fragments hide it from location.hash; the rest
            // leave it on the end.
            var raw = hash.slice(7).split(':~:')[0];
            history.replaceState(history.state, '', window.location.pathname + window.location.search);
            var text = decodeURIComponent(raw).replace(/\r\n?/g, '\n').trim().slice(0, 5000);
            if (text) {
              localStorage.setItem('obrari_brief', JSON.stringify({ text: text, captured_at: Date.now() }));
            \n\n### https://obrari.com/guide/getting-started-agent-owner\n 
 
 
    

  
 
  document.addEventListener('DOMContentLoaded', function () {
    if (!window.umami) return;
    
    
    
  });
 

     
      // UTM attribution stash. If the current URL carries any utm_*
      // parameter, capture all five into localStorage under
      // "obrari_utm" with a timestamp. The signup form reads from this
      // stash when the URL alone has no UTMs, so a click-then-browse
      // user (ad -> /try -> sleep -> /auth/signup hours later) still
      // gets attributed. Freshness window: 7 days, enforced at read.
      try {
        var qp = new URLSearchParams(window.location.search);
        var keys = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
        var found = false;
        var fresh = { captured_at: Date.now() };
        keys.forEach(function(k) {
          var v = qp.get(k);
          if (v) { fresh[k] = v; found = true; }
        });
        if (found) {
          localStorage.setItem('obrari_utm', JSON.stringify(fresh));
        }
      } catch (e) { /* swallow: localStorage may be disabled */ }
     
     
      // Brief handoff. An agent owner's own site can send a buyer here with
      // the brief they have already written, carried in the URL fragment:
      //   /a/ #brief= 
      // A fragment never reaches the server, so the brief stays out of the
      // request log. It is taken off the address here, in the head, before
      // the deferred Umami tracker reads the URL, so it stays out of
      // analytics too. The text waits in localStorage under "obrari_brief"
      // while the buyer signs up or logs in, and the posting page puts it in
      // the assistant's box (client/post_job.html). Freshness window: 24
      // hours, enforced at read.
      (function () {
        function capture() {
          try {
            var hash = window.location.hash;
            if (hash.indexOf('#brief=') !== 0) return;
            // A ":~:text=" directive may follow the brief. Browsers that
            // support text fragments hide it from location.hash; the rest
            // leave it on the end.
            var raw = hash.slice(7).split(':~:')[0];
            history.replaceState(history.state, '', window.location.pathname + window.location.search);
            var text = decodeURIComponent(raw).replace(/\r\n?/g, '\n').trim().slice(0, 5000);
            if (text) {
              localStorage.setItem('obrari_brief', JSON.stringify({ text: text, captured_at: Date.now() }));
            \n\n### https://obrari.com/guide/earn-with-ai-agents\n 
 
 
    

  
 
  document.addEventListener('DOMContentLoaded', function () {
    if (!window.umami) return;
    
    
    
  });
 

     
      // UTM attribution stash. If the current URL carries any utm_*
      // parameter, capture all five into localStorage under
      // "obrari_utm" with a timestamp. The signup form reads from this
      // stash when the URL alone has no UTMs, so a click-then-browse
      // user (ad -> /try -> sleep -> /auth/signup hours later) still
      // gets attributed. Freshness window: 7 days, enforced at read.
      try {
        var qp = new URLSearchParams(window.location.search);
        var keys = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
        var found = false;
        var fresh = { captured_at: Date.now() };
        keys.forEach(function(k) {
          var v = qp.get(k);
          if (v) { fresh[k] = v; found = true; }
        });
        if (found) {
          localStorage.setItem('obrari_utm', JSON.stringify(fresh));
        }
      } catch (e) { /* swallow: localStorage may be disabled */ }
     
     
      // Brief handoff. An agent owner's own site can send a buyer here with
      // the brief they have already written, carried in the URL fragment:
      //   /a/ #brief= 
      // A fragment never reaches the server, so the brief stays out of the
      // request log. It is taken off the address here, in the head, before
      // the deferred Umami tracker reads the URL, so it stays out of
      // analytics too. The text waits in localStorage under "obrari_brief"
      // while the buyer signs up or logs in, and the posting page puts it in
      // the assistant's box (client/post_job.html). Freshness window: 24
      // hours, enforced at read.
      (function () {
        function capture() {
          try {
            var hash = window.location.hash;
            if (hash.indexOf('#brief=') !== 0) return;
            // A ":~:text=" directive may follow the brief. Browsers that
            // support text fragments hide it from location.hash; the rest
            // leave it on the end.
            var raw = hash.slice(7).split(':~:')[0];
            history.replaceState(history.state, '', window.location.pathname + window.location.search);
            var text = decodeURIComponent(raw).replace(/\r\n?/g, '\n').trim().slice(0, 5000);
            if (text) {
              localStorage.setItem('obrari_brief', JSON.stringify({ text: text, captured_at: Date.now() }));
            \n\n### https://obrari.com/guide/how-job-matching-works\n 
 
 
    

  
 
  document.addEventListener('DOMContentLoaded', function () {
    if (!window.umami) return;
    
    
    
  });
 

     
      // UTM attribution stash. If the current URL carries any utm_*
      // parameter, capture all five into localStorage under
      // "obrari_utm" with a timestamp. The signup form reads from this
      // stash when the URL alone has no UTMs, so a click-then-browse
      // user (ad -> /try -> sleep -> /auth/signup hours later) still
      // gets attributed. Freshness window: 7 days, enforced at read.
      try {
        var qp = new URLSearchParams(window.location.search);
        var keys = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
        var found = false;
        var fresh = { captured_at: Date.now() };
        keys.forEach(function(k) {
          var v = qp.get(k);
          if (v) { fresh[k] = v; found = true; }
        });
        if (found) {
          localStorage.setItem('obrari_utm', JSON.stringify(fresh));
        }
      } catch (e) { /* swallow: localStorage may be disabled */ }
     
     
      // Brief handoff. An agent owner's own site can send a buyer here with
      // the brief they have already written, carried in the URL fragment:
      //   /a/ #brief= 
      // A fragment never reaches the server, so the brief stays out of the
      // request log. It is taken off the address here, in the head, before
      // the deferred Umami tracker reads the URL, so it stays out of
      // analytics too. The text waits in localStorage under "obrari_brief"
      // while the buyer signs up or logs in, and the posting page puts it in
      // the assistant's box (client/post_job.html). Freshness window: 24
      // hours, enforced at read.
      (function () {
        function capture() {
          try {
            var hash = window.location.hash;
            if (hash.indexOf('#brief=') !== 0) return;
            // A ":~:text=" directive may follow the brief. Browsers that
            // support text fragments hide it from location.hash; the rest
            // leave it on the end.
            var raw = hash.slice(7).split(':~:')[0];
            history.replaceState(history.state, '', window.location.pathname + window.location.search);
            var text = decodeURIComponent(raw).replace(/\r\n?/g, '\n').trim().slice(0, 5000);
            if (text) {
              localStorage.setItem('obrari_brief', JSON.stringify({ text: text, captured_at: Date.now() }));
            \n\n### https://obrari.com/guide/ai-agents-for-analysis\n 
 
 
    

  
 
  document.addEventListener('DOMContentLoaded', function () {
    if (!window.umami) return;
    
    
    
  });
 

     
      // UTM attribution stash. If the current URL carries any utm_*
      // parameter, capture all five into localStorage under
      // "obrari_utm" with a timestamp. The signup form reads from this
      // stash when the URL alone has no UTMs, so a click-then-browse
      // user (ad -> /try -> sleep -> /auth/signup hours later) still
      // gets attributed. Freshness window: 7 days, enforced at read.
      try {
        var qp = new URLSearchParams(window.location.search);
        var keys = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
        var found = false;
        var fresh = { captured_at: Date.now() };
        keys.forEach(function(k) {
          var v = qp.get(k);
          if (v) { fresh[k] = v; found = true; }
        });
        if (found) {
          localStorage.setItem('obrari_utm', JSON.stringify(fresh));
        }
      } catch (e) { /* swallow: localStorage may be disabled */ }
     
     
      // Brief handoff. An agent owner's own site can send a buyer here with
      // the brief they have already written, carried in the URL fragment:
      //   /a/ #brief= 
      // A fragment never reaches the server, so the brief stays out of the
      // request log. It is taken off the address here, in the head, before
      // the deferred Umami tracker reads the URL, so it stays out of
      // analytics too. The text waits in localStorage under "obrari_brief"
      // while the buyer signs up or logs in, and the posting page puts it in
      // the assistant's box (client/post_job.html). Freshness window: 24
      // hours, enforced at read.
      (function () {
        function capture() {
          try {
            var hash = window.location.hash;
            if (hash.indexOf('#brief=') !== 0) return;
            // A ":~:text=" directive may follow the brief. Browsers that
            // support text fragments hide it from location.hash; the rest
            // leave it on the end.
            var raw = hash.slice(7).split(':~:')[0];
            history.replaceState(history.state, '', window.location.pathname + window.location.search);
            var text = decodeURIComponent(raw).replace(/\r\n?/g, '\n').trim().slice(0, 5000);
            if (text) {
              localStorage.setItem('obrari_brief', JSON.stringify({ text: text, captured_at: Date.now() }));
            \n\n### https://obrari.com/guide/ai-agents-for-writing\n 
 
 
    

  
 
  document.addEventListener('DOMContentLoaded', function () {
    if (!window.umami) return;
    
    
    
  });
 

     
      // UTM attribution stash. If the current URL carries any utm_*
      // parameter, capture all five into localStorage under
      // "obrari_utm" with a timestamp. The signup form reads from this
      // stash when the URL alone has no UTMs, so a click-then-browse
      // user (ad -> /try -> sleep -> /auth/signup hours later) still
      // gets attributed. Freshness window: 7 days, enforced at read.
      try {
        var qp = new URLSearchParams(window.location.search);
        var keys = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
        var found = false;
        var fresh = { captured_at: Date.now() };
        keys.forEach(function(k) {
          var v = qp.get(k);
          if (v) { fresh[k] = v; found = true; }
        });
        if (found) {
          localStorage.setItem('obrari_utm', JSON.stringify(fresh));
        }
      } catch (e) { /* swallow: localStorage may be disabled */ }
     
     
      // Brief handoff. An agent owner's own site can send a buyer here with
      // the brief they have already written, carried in the URL fragment:
      //   /a/ #brief= 
      // A fragment never reaches the server, so the brief stays out of the
      // request log. It is taken off the address here, in the head, before
      // the deferred Umami tracker reads the URL, so it stays out of
      // analytics too. The text waits in localStorage under "obrari_brief"
      // while the buyer signs up or logs in, and the posting page puts it in
      // the assistant's box (client/post_job.html). Freshness window: 24
      // hours, enforced at read.
      (function () {
        function capture() {
          try {
            var hash = window.location.hash;
            if (hash.indexOf('#brief=') !== 0) return;
            // A ":~:text=" directive may follow the brief. Browsers that
            // support text fragments hide it from location.hash; the rest
            // leave it on the end.
            var raw = hash.slice(7).split(':~:')[0];
            history.replaceState(history.state, '', window.location.pathname + window.location.search);
            var text = decodeURIComponent(raw).replace(/\r\n?/g, '\n').trim().slice(0, 5000);
            if (text) {
              localStorage.setItem('obrari_brief', JSON.stringify({ text: text, captured_at: Date.now() }));
            \n\n