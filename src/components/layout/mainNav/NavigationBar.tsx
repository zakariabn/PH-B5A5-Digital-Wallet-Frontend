import HamburgerIcon from "@/assets/icons/HambargerIcon";
import Logo from "@/assets/icons/Logo";
import InfoMenu from "@/components/layout/mainNav/components/info-menu";
import NotificationMenu from "@/components/layout/mainNav/components/notification-menu";
import UserMenu from "@/components/layout/mainNav/components/user-menu";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { useUserInfoQuery } from "@/redux/features/user/user.api";
import { publicRouteItems } from "@/routes/publicRouteItems";

import { Link, useLocation } from "react-router";

// Navigation links array to be used in both desktop and mobile menus
const navigationLinks = publicRouteItems;
// navigationLinks.push({ title: "App", url: "/app" });

if (!navigationLinks || !(navigationLinks.length > 0)) {
  console.error("Navigation item not found");
  throw new Error("Nav items not found");
}

function MobileMainNavMenu() {
  return (
    <div>
      {/* Mobile menu trigger */}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            className='group size-8 md:hidden'
            variant='ghost'
            size='icon'
          >
            <HamburgerIcon />
          </Button>
        </PopoverTrigger>
        <PopoverContent align='start' className='w-36 p-1 md:hidden'>
          <NavigationMenu className='max-w-none *:w-full'>
            <NavigationMenuList className='flex-col items-start gap-0 md:gap-2'>
              {navigationLinks.map((item, index) => (
                <NavigationMenuItem key={index} className='w-full'>
                  <NavigationMenuLink href={item.url} className='py-1.5'>
                    {item.title}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </PopoverContent>
      </Popover>
    </div>
  );
}

export default function MainNavigationBar() {
  const location = useLocation();
  const { data: userData } = useUserInfoQuery(undefined);

  return (
    <header className='border-b px-4 md:px-6   '>
      <div className='container mx-auto flex h-16 items-center justify-between gap-4'>
        {/* Left side */}
        <div className='flex items-center gap-2'>
          {/* logo hide in mobile */}
          <Link to='/'>
            <Logo className='h-12 w-12 hidden md:block' />
          </Link>

          {/* Mobile navigation menu */}
          <MobileMainNavMenu />
        </div>

        {/* middle nav menu */}
        <div className='flex items-center gap-6'>
          {/* Logo hide in desktop */}
          <Logo className='h-12 w-12 md:hidden'></Logo>

          {/* Navigation menu */}
          <NavigationMenu className='max-md:hidden'>
            <NavigationMenuList className='gap-2'>
              {navigationLinks.map((item, index) => (
                <NavigationMenuItem key={index}>
                  <Link
                    to={item.url}
                    className={cn(
                      "text-muted-foreground px-1.5 font-medium",
                      item.url === location.pathname &&
                        "font-bold, text-destructive border-b-2 px-2 py-1 rounded-full"
                    )}
                  >
                    {item.title}
                  </Link>
                </NavigationMenuItem>
              ))}

              {/* wallet app page */}
              {userData?.role !== "ADMIN" && (
                <Link
                  // isActive={item.url === location.pathname}
                  to={"/app"}
                  className={cn("text-muted-foreground px-1.5 font-medium")}
                >
                  {"App"}
                </Link>
              )}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Right side */}
        <div className='flex items-center gap-4'>
          <div className='flex items-center gap-2'>
            {/* Info menu */}
            <InfoMenu />
            {/* Notification */}
            <NotificationMenu />
          </div>

          {/* User menu */}
          {userData ? (
            <UserMenu userData={userData} />
          ) : (
            <div className='space-x-3 font-semibold text-muted-foreground'>
              <Link to='/login' className='hover:text-primary'>
                Login
              </Link>
              <Link to='/Register' className='hover:text-primary'>
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
