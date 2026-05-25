type ContainerProps = {
  children: React.ReactNode;
};

export function Container({ children }: ContainerProps) {
  return (
    <div className="min-h-screen w-full max-w-2xl bg-white dark:bg-black py-20 px-3">
      {children}
    </div>
  );
}
