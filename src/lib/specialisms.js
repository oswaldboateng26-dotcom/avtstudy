/**
 * Hides occupational-specialism topics the student is not studying.
 *
 * Core and employer-set-project topics always pass through. A topic whose
 * component is one of a specification's occupational specialisms only appears
 * when that specialism is the one recorded on the student's enrolment, so a
 * course never mixes three specialisms into one generic list.
 */
export function filterBySpecialism(topics, specifications, enrolments) {
  const chosen = {};
  (enrolments || []).forEach((e) => {
    chosen[e.specification_id] = e.occupational_specialism || "";
  });

  const lists = {};
  (specifications || []).forEach((s) => {
    lists[s.id] = s.occupational_specialisms || [];
  });

  return (topics || []).filter((t) => {
    const specialisms = lists[t.specification_id] || [];
    if (!specialisms.length) return true;
    if (!specialisms.includes(t.component_name)) return true;
    return t.component_name === chosen[t.specification_id];
  });
}