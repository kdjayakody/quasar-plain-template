export function logout ({ commit }) {
  commit('setUser', null)
}
