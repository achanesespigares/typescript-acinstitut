function unidades(guardadas: number | undefined): void {
  const conO = guardadas || 10;
  const conDos = guardadas ?? 10;
  console.log(conO, conDos);
}

unidades(undefined);
unidades(0);
