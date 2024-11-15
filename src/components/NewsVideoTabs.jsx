import React from "react";
import * as NavigationMenuPrimitives from "@radix-ui/react-navigation-menu";

// Utility function to combine classes
const cx = (...classes) => classes.filter(Boolean).join(" ");

function getSubtree(options, content) {
  const { asChild, children } = options;
  if (!asChild)
    return typeof content === "function" ? content(children) : content;
  const firstChild = React.Children.only(children);
  return React.cloneElement(firstChild, {
    children:
      typeof content === "function"
        ? content(firstChild.props.children)
        : content,
  });
}

const NewsVideoTabs = React.forwardRef(
  ({ activeTab, setActiveTab, tabs, className, heading, ...props }, ref) => {
    return (
      <div className="w-full mt-24">
        {/* Heading for the tabs section */}
        {heading && <h2 className="text-xl font-semibold mb-4">{heading}</h2>}

        {/* Container for tabs with horizontal scroll on small screens */}
        <NavigationMenuPrimitives.Root
          ref={ref}
          className="relative w-full mt-32"
          {...props}
        >
          <NavigationMenuPrimitives.List
            className={cx(
              "flex items-center justify-start whitespace-nowrap",
              "overflow-x-auto scrollbar-hide",
              "mb-4",
              className
            )}
          >
            {tabs.map((tab) => (
              <NavigationMenuPrimitives.Item key={tab.id} className="flex">
                <NavigationMenuPrimitives.Link
                  active={activeTab === tab.id}
                  onSelect={(event) => {
                    event.preventDefault();
                    setActiveTab(tab.id);
                  }}
                  className={cx(
                    "group relative flex shrink-0 select-none items-center justify-center",
                    "px-4 py-3 cursor-pointer",
                    // Adjusted font size and underline shadow
                    "frank text-xs md:text-sm font-semibold",
                    activeTab === tab.id
                      ? "text-green border-b-2 border-[#1c7d50b0]"
                      : "text-lightgray",
                    "hover:text-green"
                  )}
                >
                  {getSubtree(
                    { asChild: false, children: tab.label },
                    (children) => (
                      <span className="whitespace-nowrap">{children}</span>
                    )
                  )}
                </NavigationMenuPrimitives.Link>
              </NavigationMenuPrimitives.Item>
            ))}
          </NavigationMenuPrimitives.List>
        </NavigationMenuPrimitives.Root>
      </div>
    );
  }
);

NewsVideoTabs.displayName = "NewsVideoTabs";

export default NewsVideoTabs;
