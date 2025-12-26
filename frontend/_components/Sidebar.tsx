"use client";
import SideBarItem from "@/_components/SideBarItem"
import Link from "next/link";
import Image from "next/image";
import {
  BookOpen,
  SquarePlay,
  Settings,
  PhoneCall,
  Workflow,
  VectorSquare,
  Link2,
} from "lucide-react";
import { useState, createContext, ReactNode } from "react";
export const SidebarContext = createContext(true);

export default function Sidebar({ children }: { children: ReactNode }) {
  
  
  
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <>
      <aside
        className={`h-screen sticky top-0 ${
          isExpanded ? "w-64" : "w-20"
        } transition-all duration-300`}
      // hover event handlers to the main aside element
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
      >
        <nav
          className="h-full bg-gray-900 flex flex-col border-r shadow-sm 
   overflow-y-auto "
        >
          <div className="w-full bg-gray-900 my-8 px-4 py-3   sticky top-0 left-0 z-10 border-b border-gray-200">
            
            <Link href="/" className="no-underline flex items-center gap-2">
              <div className="flex  items-center mb-5">
                  <div className="flex items-center">
                <Image
                  src="/logo.svg"
                  width={28}
                  height={28}
                  className="h-7 w-7"
                  alt="Logo"
                />
              </div>

              <span
                className={`overflow-hidden transition-all duration-300 whitespace-nowrap text-white font-semibold ${
                  isExpanded ? "w-auto opacity-100 ml-2" : "w-0 opacity-0"
                }`}
              >
                zeeve
              </span>
              </div>         
            </Link>
          </div>

       
          <SidebarContext.Provider value={isExpanded}>
            {isExpanded && (
              <span className="text-blue-400 p-2 m-2 font-medium">
                {" "}
                MAIN MENU
              </span>
            )}
            <ul className="flex-1 m-2 gap-1 pb-2 border-b border-gray-200 space-y-2">
              {children}
            </ul>

            {isExpanded && (
              <span className="text-blue-400 p-2 m-2 font-medium">
                {" "}
                APPCHAINS & ROLLUPS
              </span>
            )}
            <ul className="flex-1 m-2 gap-1 text-white border-b border-gray-200 pace-y-2 pb-2">
              <SideBarItem
                icon={
                  <Image
                    width={6}
                    height={6}
                    className="h-6 w-6"
                    src="/arbitrum-arb-logo.png"
                    alt=""
                  />
                }
                text="Arbitrum Orbit"
              />
              <SideBarItem
                icon={
                  <Image
                    width={6}
                    height={6}
                    className="h-6 w-6"
                    src="/optimism-ethereum-op-logo.png"
                    alt=""
                  />
                }
                text="OP Stack"
              />
              <SideBarItem
                icon={
                  <Image
                    width={6}
                    height={6}
                    className="h-6 w-6"
                    src="/arbitrum-arb-logo.png"
                    alt=""
                  />
                }
                text="zkSync Hyperchains"
              />
              <SideBarItem
                icon={
                  <Image
                    width={6}
                    height={6}
                    className="h-6 w-6"
                    src="/polygon-matic-logo.png"
                    alt=""
                  />
                }
                text="Polygon CDK"
              />
              <SideBarItem
                icon={
                  <Image
                    width={6}
                    height={6}
                    className="h-6 w-6"
                    src="/avalanche-avax-logo.png"
                    alt=""
                  />
                }
                text="Avalanche L1s"
              />
              <SideBarItem
                icon={
                  <Image
                    width={6}
                    height={6}
                    className="h-6 w-6"
                    src="/arbitrum-arb-logo.png"
                    alt=""
                  />
                }
                text="Parachains"
              />
            </ul>
            {/* end of appchains */}

            {isExpanded && (
              <span className="text-blue-400 p-2 m-2 font-medium">
                {" "}
                NODE INFRASTRUCTURE
              </span>
            )}
            <ul className="flex-1 m-2 gap-1 text-white border-b border-gray-200 space-y-2 pb-2">
              <Link href="/protected/nodes">
              <SideBarItem
                icon={<Workflow color="white" size={20} />}
                text="RPC Nodes"
              />
              </Link>
              <SideBarItem
                icon={<Workflow color="white" size={20} />}
                text="Archive Nodes"
              />
              <SideBarItem
                icon={<Workflow color="white" size={20} />}
                text="Validator Nodes"
              />
            </ul>
            {/* end of node */}

            {isExpanded && (
              <span className="text-blue-400 p-2 m-2 font-medium">TRACEYE</span>
            )}
            <ul className="flex-1 m-2 gap-1 text-white border-b border-gray-200 space-y-2 pb-2">
              <SideBarItem
                icon={<VectorSquare color="white" size={20} />}
                text="Hosted Subgraphs"
              />
              <SideBarItem
                icon={<VectorSquare color="white" size={20} />}
                text="Graph Nodes"
              />
              <SideBarItem
                icon={<VectorSquare color="white" size={20} />}
                text="Subquery Nodes"
              />
              <SideBarItem
                icon={<VectorSquare color="white" size={20} />}
                text="Hosted Subquery"
              />
            </ul>
            {/* end of traceye */}

            {isExpanded && (
              <span className="text-blue-400 p-2 m-2 font-medium">
                PERMISSIVE CHAINS
              </span>
            )}
            <ul className="flex-1 m-2 gap-1 text-white border-b border-gray-600 pb-2">
              <SideBarItem
                icon={<Link2 color="white" size={20} />}
                text="Besu"
              />
              <SideBarItem
                icon={<Link2 color="white" size={20} />}
                text="Hyperledger Fabric"
              />
              <SideBarItem
                icon={<Link2 color="white" size={20} />}
                text="R3 Corda"
              />
            </ul>
            {/* end of permissive chains */}

            <ul className="flex-1 m-2 gap-1 text-white border-b border-gray-600 pb-2">
              <SideBarItem
                icon={<BookOpen color="white" size={20} />}
                text="Documentation"
              />
              <SideBarItem
                icon={<SquarePlay color="white" size={20} />}
                text="Videos"
              />
            </ul>
            <ul className="flex-1 m-2 gap-1 text-white b pb-2">
              
                <SideBarItem
                  icon={<Settings color="white" size={20} />}
                  text="Settings"
                />
              
              <SideBarItem
                icon={<PhoneCall color="white" size={20} />}
                text="Help Desk"
              />
            </ul>
          </SidebarContext.Provider>
        </nav>
      </aside>
    </>
  );
}