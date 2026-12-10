import { useSlideContext } from "@slidev/client";
import {
  Comment,
  Fragment,
  Text,
  defineComponent,
  h,
  isVNode,
  onMounted,
  onUnmounted,
  ref,
  type VNode,
} from "vue";

function elements(nodes: VNode[]): VNode[] {
  return nodes.flatMap((node) => {
    if (node.type === Fragment && Array.isArray(node.children))
      return elements(node.children.filter(isVNode));
    if (
      node.type === Comment ||
      (node.type === Text && !String(node.children).trim())
    )
      return [];
    return [node];
  });
}

export default defineComponent({
  name: "FocusClicks",
  setup(_, { slots }) {
    const { $clicksContext: clicks } = useSlideContext();
    const id = Symbol("focus-clicks");
    const start = ref<number>();
    let count = 0;

    onMounted(() => {
      // shortcut: the item count is fixed at mount, re-register if dynamic lists are needed.
      if (!count) return;
      const info = clicks.calculateSince("+1", count);
      if (!info) return;
      start.value = info.start;
      clicks.register(id, info);
    });

    onUnmounted(() => clicks.unregister(id));

    return () => {
      const nodes = elements(slots.default?.() ?? []);
      const list =
        nodes.length === 1 &&
        (nodes[0].type === "ul" || nodes[0].type === "ol") &&
        Array.isArray(nodes[0].children)
          ? nodes[0]
          : undefined;
      const items = list
        ? elements((list.children as VNode[]).filter(isVNode))
        : nodes;
      count = items.length;

      const children = items.map((item, index) => {
        const active =
          start.value !== undefined && clicks.current === start.value + index;
        const content = list ? item.children : item;
        const Content = () => content;
        const displayed =
          active && slots.focus
            ? slots.focus({ Content, index: index + 1 })
            : content;
        if (list) {
          return h(
            item.type as string,
            { ...item.props, class: [item.props?.class, "focus-clicks-item"] },
            displayed,
          );
        }
        return h("div", { class: "focus-clicks-item" }, displayed);
      });

      return list
        ? h(list.type as string, list.props, children)
        : h("div", children);
    };
  },
});
