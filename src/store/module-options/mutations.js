export function updateLeftDrawer (state, payload) {
  if (payload && payload.updates && typeof payload.updates.leftDrawer === 'boolean') {
    state.leftDrawerOpen = payload.updates.leftDrawer
    return
  }

  if (typeof payload === 'boolean') {
    state.leftDrawerOpen = payload
    return
  }

  state.leftDrawerOpen = !state.leftDrawerOpen
}
