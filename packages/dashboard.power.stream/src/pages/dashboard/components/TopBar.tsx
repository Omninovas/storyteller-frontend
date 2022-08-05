function TopBar() {
  // if (!props.sessionWrapper.isLoggedIn()) {
  //   return (
  //     <div className="container vh-100 d-flex align-items-center">
  //       <div className="w-100">
  //         <h1 className="text-center">Must Log In</h1>
  //       </div>
  //     </div>
  //   );
  // }

  return (
    <div className="mb-4">
      <div>
        <div className="d-grid gap-3 d-flex justify-content-end align-items-center ps-3 pt-lg-0 ps-lg-0 pb-4">
          <button type="button" className="btn btn-secondary">
            BFlatastic (FakeYou)
          </button>
          <button type="button" className="btn btn-destructive">
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
}

export { TopBar };
