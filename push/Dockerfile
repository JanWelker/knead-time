# syntax=docker/dockerfile:1@sha256:4edf897a3ffa55b89f906fc8cc78afdb3f1834cc9c7083565e611a8a7d5fe99e
# The runtime is distroless: Debian 13's libc, no shell, no package manager.
# Python is uv's standalone build of the minor in .python-version, copied in
# whole, so the image runs the interpreter CI tests on. See README.md, Tooling.
FROM ghcr.io/astral-sh/uv:trixie-slim@sha256:30ec12669a921f9bc865bac187cd8fe402d9ef79f88a9d1c2caec8ab41af1705 AS build
ENV UV_COMPILE_BYTECODE=1 UV_LINK_MODE=copy UV_PYTHON_INSTALL_DIR=/python UV_PYTHON_PREFERENCE=only-managed
WORKDIR /app
COPY .python-version ./
RUN uv python install
COPY pyproject.toml uv.lock README.md ./
RUN --mount=type=cache,target=/root/.cache/uv \
    uv sync --locked --no-dev --no-install-project
COPY kneadtime_push ./kneadtime_push
RUN --mount=type=cache,target=/root/.cache/uv \
    uv sync --locked --no-dev --no-editable
# The service runs the interpreter and the stdlib, nothing that installs or
# draws: drop pip, ensurepip's bundled wheel, Tcl/Tk with IDLE and turtle, and
# the headers, config scripts and terminfo that only a build would read.
RUN cd /python/cpython-*.*.*-*/ \
 && rm -rf bin/idle* bin/pip* bin/*-config include share BUILD lib/pkgconfig \
      lib/libtcl* lib/tcl* lib/tk* lib/itcl* lib/thread* \
      lib/python3.*/config-* lib/python3.*/site-packages/pip* \
      lib/python3.*/ensurepip lib/python3.*/idlelib lib/python3.*/tkinter \
      lib/python3.*/turtledemo lib/python3.*/turtle.py lib/python3.*/lib-dynload/_tkinter.*

FROM gcr.io/distroless/cc-debian13:nonroot@sha256:147226966a55b5d45e282d5c504872f2b0abcc2ef2a3a7eba44f8e175f872bdd
# The venv's interpreter links into /python, the same path in both stages.
COPY --from=build /python /python
COPY --from=build /app/.venv /app/.venv
ENV PATH=/app/.venv/bin:$PATH PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
# Fails the build when a compiled wheel does not load under this interpreter,
# or when the trim above took a module the service imports.
RUN ["python", "-c", "import kneadtime_push.app, psycopg, psycopg_binary, cryptography.hazmat.bindings._rust, uvicorn, ssl"]
USER 65532:65532
EXPOSE 8080
ENTRYPOINT ["python", "-m", "uvicorn", "--factory", "kneadtime_push.app:main", "--host", "0.0.0.0", "--port", "8080"]
