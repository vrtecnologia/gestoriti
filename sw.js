// O Gestor de TI mudou de endereço. Este arquivo só desliga o app antigo nos aparelhos em que ele estava instalado.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  await caches.delete("gestorti-v1");
  await self.registration.unregister();
  // uma aba antiga esquecida aberta continuaria sincronizando com o Google: recarrega para cair no endereço novo
  for (const c of await self.clients.matchAll({ type: "window", includeUncontrolled: true })) {
    if (c.url.startsWith(self.registration.scope)) c.navigate(c.url).catch(() => {});
  }
})()));
